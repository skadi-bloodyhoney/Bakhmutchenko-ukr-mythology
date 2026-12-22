const requireAdminKey = require('../../src/middleware/requireAdminKey');

function run(providedKey) {
  const req = { get: () => providedKey };
  const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
  const next = jest.fn();
  requireAdminKey(req, res, next);
  return { res, next };
}

describe('requireAdminKey', () => {
  beforeEach(() => { process.env.ADMIN_API_KEY = 'test-key'; });
  afterEach(() => { delete process.env.ADMIN_API_KEY; });

  test('пропускає запит із правильним ключем', () => {
    const { res, next } = run('test-key');

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });

  test.each([undefined, '', 'bad-key!', 'test-key-longer'])('повертає 401 для ключа %p', (key) => {
    const { res, next } = run(key);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test('повертає 503, якщо ключ на сервері не налаштовано', () => {
    delete process.env.ADMIN_API_KEY;

    const { res } = run('test-key');

    expect(res.status).toHaveBeenCalledWith(503);
  });
});
