const mongoose = require('mongoose');
const Hub = require('../models/Hub');
const Parcel = require('../models/Parcel');
const Customer = require('../models/Customer');
const parcelEvents = require('../events/parcelEvents');
const { calculateCharge, generateTrackingId, isValidStatusTransition } = require('../utils/parcelRules');

const parcelIdentifier = (value) => (mongoose.isValidObjectId(value) ? { _id: value } : { trackingId: value });

const createParcel = async (req, res, next) => {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;
    const hub = await Hub.findOne({ _id: originHubId, isOperational: true });

    if (!hub) {
      return res.status(400).json({ success: false, message: 'Origin hub does not exist or is not operational' });
    }

    const customer = await Customer.findById(req.user.id).select('email');
    if (!customer) return res.status(401).json({ success: false, message: 'Customer account not found' });

    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const parcel = await Parcel.create({
          trackingId: generateTrackingId(),
          customerId: req.user.id,
          originHubId,
          destinationCity: destinationCity.trim(),
          weightKg,
          serviceType,
          charge: calculateCharge(weightKg, serviceType),
          status: 'booked',
        });
        parcelEvents.emit('parcel-booked', {
          trackingId: parcel.trackingId,
          destinationCity: parcel.destinationCity,
          customerEmail: customer.email,
        });
        return res.status(201).json({ success: true, data: parcel });
      } catch (error) {
        if (error.code !== 11000 || attempt === 2) {
          throw error;
        }
      }
    }
  } catch (error) {
    return next(error);
  }
};

const listMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('originHubId', 'name city');
    return res.status(200).json({ success: true, data: parcels });
  } catch (error) {
    return next(error);
  }
};

const cancelParcel = async (req, res, next) => {
  try {
    const parcel = await Parcel.findOne(parcelIdentifier(req.params.id));
    if (!parcel) {
      return res.status(404).json({ success: false, message: 'Parcel not found' });
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You do not own this parcel' });
    }

    if (parcel.status !== 'booked') {
      return res.status(400).json({ success: false, message: 'Only booked parcels can be cancelled' });
    }

    const updatedParcel = await Parcel.findOneAndUpdate(
      { _id: parcel._id, customerId: req.user.id, status: 'booked' },
      { $set: { status: 'cancelled' } },
      { new: true, runValidators: true },
    );

    if (!updatedParcel) {
      return res.status(400).json({ success: false, message: 'Parcel status changed before cancellation' });
    }

    return res.status(200).json({ success: true, data: updatedParcel });
  } catch (error) {
    return next(error);
  }
};

const updateParcelStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) {
      return res.status(404).json({ success: false, message: 'Parcel not found' });
    }

    if (!isValidStatusTransition(parcel.status, status)) {
      return res.status(400).json({ success: false, message: 'Status must move exactly one step forward' });
    }

    const updatedParcel = await Parcel.findOneAndUpdate(
      { _id: parcel._id, status: parcel.status },
      { $set: { status } },
      { new: true, runValidators: true },
    );

    if (!updatedParcel) {
      return res.status(400).json({ success: false, message: 'Parcel status changed before this update' });
    }

    return res.status(200).json({ success: true, data: updatedParcel });
  } catch (error) {
    return next(error);
  }
};

module.exports = { createParcel, listMyParcels, cancelParcel, updateParcelStatus };
