const Hub = require('../models/Hub');

const listHubs = async (req, res, next) => {
  try {
    const hubs = await Hub.find().sort({ city: 1, name: 1 });
    return res.status(200).json({ success: true, data: hubs });
  } catch (error) {
    return next(error);
  }
};

const toggleHub = async (req, res, next) => {
  try {
    const hub = await Hub.findById(req.params.id);
    if (!hub) {
      return res.status(404).json({ success: false, message: 'Hub not found' });
    }

    hub.isOperational = !hub.isOperational;
    await hub.save();
    return res.status(200).json({ success: true, data: hub });
  } catch (error) {
    return next(error);
  }
};

module.exports = { listHubs, toggleHub };
