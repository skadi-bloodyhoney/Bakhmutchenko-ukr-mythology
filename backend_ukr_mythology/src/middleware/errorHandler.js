const logger = require('../config/logger');

// Помилки Sequelize, причина яких — дані клієнта, а не збій сервера
const CLIENT_DB_ERRORS = {
  SequelizeForeignKeyConstraintError: 'Категорії або регіону з таким номером немає',
  SequelizeValidationError: 'Помилка валідації даних',
};

// Клієнт бачить лише загальний текст: деталі парсера й бази лишаються в журналі.
function publicMessage(err, status) {
  if (CLIENT_DB_ERRORS[err.name]) return CLIENT_DB_ERRORS[err.name];
  if (err.type === 'entity.parse.failed') return 'Некоректний JSON у тілі запиту';
  if (status === 413) return 'Тіло запиту завелике';
  return status >= 500 ? 'Внутрішня помилка сервера' : 'Некоректний запит';
}

function errorHandler(err, req, res, next) {
  const status = err.status || (CLIENT_DB_ERRORS[err.name] ? 400 : 500);
  logger.log(status >= 500 ? 'error' : 'warn', err.message || err.name, {
    error: err.name,
    method: req.method,
    url: req.originalUrl,
    status,
    stack: err.stack,
  });
  res.status(status).json({ message: publicMessage(err, status) });
}
module.exports = errorHandler;
