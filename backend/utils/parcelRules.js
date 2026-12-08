const FLOW = [
  'booked',
  'in-transit',
  'out-for-delivery',
  'delivered',
];

const calculateCharge = (weightKg, serviceType = 'standard') => {
  const baseCharge = 50 + 20 * Number(weightKg);
  return Math.round(baseCharge * (serviceType === 'express' ? 1.5 : 1));
};

const generateTrackingId = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `SP-${timestamp}-${randomPart}`;
};

const isValidStatusTransition = (currentStatus, nextStatus) => {
  if (currentStatus === 'cancelled' || nextStatus === 'cancelled') {
    return false;
  }

  const currentIndex = FLOW.indexOf(currentStatus);
  const nextIndex = FLOW.indexOf(nextStatus);

  return currentIndex !== -1 && nextIndex === currentIndex + 1;
};

module.exports = {
  FLOW,
  calculateCharge,
  generateTrackingId,
  isValidStatusTransition,
};
