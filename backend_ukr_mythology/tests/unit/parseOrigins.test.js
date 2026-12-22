const { parseOrigins } = require('../../src/utils/parseOrigins');

describe('parseOrigins', () => {
  test('розбиває список доменів і прибирає пробіли', () => {
    const value = 'https://a.ua, https://b.ua ,';

    const origins = parseOrigins(value);

    expect(origins).toEqual(['https://a.ua', 'https://b.ua']);
  });

  test('повертає порожній масив, якщо змінну не задано', () => {
    expect(parseOrigins(undefined)).toEqual([]);
  });
});
