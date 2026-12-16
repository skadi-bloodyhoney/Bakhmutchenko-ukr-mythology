const crypto = require('crypto');

function requireAdminKey(req, res, next) {
  const expected = process.env.ADMIN_API_KEY;
  const provided = req.get('X-API-Key') || '';

  if (!expected) {
    return res.status(503).json({ message: 'Зміна даних вимкнена: ADMIN_API_KEY не налаштовано' });
  }

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ message: 'Потрібен ключ адміністратора' });
  }
  next();
}

module.exports = requireAdminKey;
