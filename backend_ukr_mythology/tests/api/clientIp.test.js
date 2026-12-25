const request = require('supertest');
const app = require('../../src/app');
const { MythologicalObject, sequelize } = require('../../src/models');

const URL = '/api/mythological-objects';
beforeEach(() => { jest.spyOn(MythologicalObject, 'findAll').mockResolvedValue([]); });
afterEach(() => { jest.restoreAllMocks(); });
afterAll(() => sequelize.close());

async function remaining(forwardedFor) {
  const res = await request(app).get(URL).set('X-Forwarded-For', forwardedFor);
  return Number(res.headers.ratelimit.match(/remaining=(\d+)/)[1]);
}

// Останню адресу додає другий проксі, передостання — справжній клієнт.
test('ліміт рахується для клієнта, а не для проксі', async () => {
  const first = await remaining('203.0.113.1, 10.0.0.1');

  expect(await remaining('203.0.113.1, 10.0.0.2')).toBe(first - 1);
  expect(await remaining('203.0.113.2, 10.0.0.1')).toBe(first);
});

test('підроблена адреса не дає нового ліміту', async () => {
  const first = await remaining('203.0.113.3, 10.0.0.1');

  expect(await remaining('1.2.3.4, 203.0.113.3, 10.0.0.1')).toBe(first - 1);
});
