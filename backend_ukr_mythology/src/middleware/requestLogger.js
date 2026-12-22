const logger = require('../config/logger');

function levelFor(status) {
  if (status >= 500) return 'error';
  if (status >= 400) return 'warn';
  return 'info';
}

// Записує кожен запит після відповіді. Заголовки й тіло не логуються: там може бути X-API-Key.
function requestLogger(req, res, next) {
  const startedAt = process.hrtime.bigint();
  res.on('finish', () => {
    logger.log(levelFor(res.statusCode), 'HTTP request', {
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
      status: res.statusCode,
      durationMs: Math.round(Number(process.hrtime.bigint() - startedAt) / 1e6),
    });
  });
  next();
}

module.exports = { requestLogger, levelFor };
