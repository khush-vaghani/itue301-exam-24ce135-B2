const mongoose = require('mongoose');

const validateParcel = (req, res, next) => {
  const { destinationCity, weightKg, serviceType, originHubId } = req.body;
  const errors = [];

  if (typeof destinationCity !== 'string' || !destinationCity.trim()) {
    errors.push('destinationCity must be a non-empty string');
  }

  if (typeof weightKg !== 'number' || !Number.isFinite(weightKg) || weightKg < 0.1 || weightKg > 30) {
    errors.push('weightKg must be a number between 0.1 and 30');
  }

  if (!['standard', 'express'].includes(serviceType)) {
    errors.push('serviceType must be standard or express');
  }

  if (!mongoose.isValidObjectId(originHubId)) {
    errors.push('originHubId must be a valid MongoDB ObjectId');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Invalid parcel data', errors });
  }

  return next();
};

module.exports = validateParcel;
