const Hub = require('../models/Hub');
const cache = require('../config/cache');
const CACHE_KEY = 'hubs:all';

const listHubs = async (req, res, next) => {
  try {
    const cachedHubs = cache.get(CACHE_KEY);
    if (cachedHubs) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({ success: true, data: cachedHubs });
    }
    const hubs = await Hub.find().sort({ city: 1, name: 1 });
    cache.set(CACHE_KEY, hubs);
    res.set('X-Cache', 'MISS');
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
    cache.del(CACHE_KEY);
    return res.status(200).json({ success: true, data: hub });
  } catch (error) {
    return next(error);
  }
};

module.exports = { listHubs, toggleHub };
