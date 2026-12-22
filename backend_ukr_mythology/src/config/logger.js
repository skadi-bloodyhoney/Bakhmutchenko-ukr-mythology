const winston = require('winston');

const { combine, timestamp, errors, json, colorize } = winston.format;

// Рядок журналу — один JSON-об'єкт. LOG_COLOR=true фарбує його за рівнем (для локальної консолі).
const formats = [errors({ stack: true }), timestamp(), json()];
if (process.env.LOG_COLOR === 'true') formats.push(colorize({ all: true }));

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug'),
  silent: process.env.NODE_ENV === 'test',
  defaultMeta: { service: 'mythology-api' },
  format: combine(...formats),
  // stdout — стандарт для контейнерів: журнал збирає Docker або хостинг
  transports: [new winston.transports.Console()],
});

module.exports = logger;
