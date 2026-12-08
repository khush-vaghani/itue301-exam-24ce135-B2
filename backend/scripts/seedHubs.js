require('dotenv').config();

const mongoose = require('mongoose');
const connectDatabase = require('../config/db');
const Hub = require('../models/Hub');

const hubs = [
  { name: 'Ahmedabad Central Hub', city: 'Ahmedabad', pincode: '380001', isOperational: true },
  { name: 'Surat Regional Hub', city: 'Surat', pincode: '395003', isOperational: true },
  { name: 'Vadodara Express Hub', city: 'Vadodara', pincode: '390001', isOperational: false },
];

const seedHubs = async () => {
  try {
    await connectDatabase();

    for (const hub of hubs) {
      await Hub.updateOne(
        { name: hub.name, city: hub.city, pincode: hub.pincode },
        { $set: hub },
        { upsert: true, runValidators: true },
      );
    }

    console.log(`Hub seed completed: ${hubs.length} records checked`);
  } catch (error) {
    console.error(`Hub seed failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedHubs();
