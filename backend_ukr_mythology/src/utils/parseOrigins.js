// Чиста функція: «https://a.ua, https://b.ua» → ['https://a.ua', 'https://b.ua']
function parseOrigins(value) {
  return (value || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

module.exports = { parseOrigins };
