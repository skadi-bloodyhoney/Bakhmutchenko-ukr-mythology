const logger = require('../config/logger');

function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  logger.log(status >= 500 ? 'error' : 'warn', err.message || err.name, {
    error: err.name,
    method: req.method,
    url: req.originalUrl,
    status,
    stack: err.stack,
  });
  res.status(status).json({ message: status === 500 ? 'Внутрішня помилка сервера' : err.message });
}
module.exports = errorHandler;
