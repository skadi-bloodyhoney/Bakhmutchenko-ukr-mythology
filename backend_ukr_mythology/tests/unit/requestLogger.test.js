const { levelFor } = require('../../src/middleware/requestLogger');

test.each([[200, 'info'], [201, 'info'], [401, 'warn'], [404, 'warn'], [500, 'error'], [503, 'error']])(
  'статус %i записується з рівнем %s',
  (status, level) => {
    expect(levelFor(status)).toBe(level);
  }
);
