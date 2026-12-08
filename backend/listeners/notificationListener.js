const parcelEvents = require('../events/parcelEvents');

parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, customerEmail }) => {
  const timestamp = () => new Date().toISOString();
  try {
    console.log(`[NOTIFY] start [${timestamp()}] trackingId=${trackingId} destination=${destinationCity} email=${customerEmail}`);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(`[NOTIFY] done [${timestamp()}] trackingId=${trackingId} destination=${destinationCity} email=${customerEmail}`);
  } catch (error) {
    console.error(`[NOTIFY] error [${timestamp()}] trackingId=${trackingId}: ${error.message}`);
  }
});
