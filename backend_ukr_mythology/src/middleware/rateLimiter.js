const { rateLimit } = require('express-rate-limit');

const WINDOW_MS = 60 * 1000;

function limitFrom(value, fallback) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

// Обмежує кількість запитів з однієї IP-адреси за хвилину; зайві отримують 429.
function createLimiter(limit, options = {}) {
  return rateLimit({
    windowMs: WINDOW_MS,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { message: 'Забагато запитів. Спробуйте за хвилину' },
    ...options,
  });
}

const isRead = (req) => ['GET', 'HEAD', 'OPTIONS'].includes(req.method);

const apiLimiter = createLimiter(limitFrom(process.env.RATE_LIMIT_MAX, 300));
// Суворіше для зміни даних: не дає підбирати ключ адміністратора.
const writeLimiter = createLimiter(limitFrom(process.env.RATE_LIMIT_WRITE_MAX, 30), { skip: isRead });

module.exports = { apiLimiter, writeLimiter, createLimiter, limitFrom, isRead };
