// Centralized error handler
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Server error";
  if (process.env.NODE_ENV !== "test") {
    // Basic logging; can be replaced with pino/winston later
    // Avoid leaking stack traces in production responses
    // eslint-disable-next-line no-console
    console.error("ErrorHandler:", message, err.stack ? `\n${err.stack}` : "");
  }
  res.status(status).json({ message });
}

module.exports = errorHandler;
