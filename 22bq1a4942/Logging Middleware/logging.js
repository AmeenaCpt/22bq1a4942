// Logging Middleware for React
const logEvent = (eventType, message) => {
  const timestamp = new Date().toISOString();
  console.log(`[${eventType}] - ${timestamp}: ${message}`);
};

export default logEvent;
