const request = require('supertest');
const app = require('../../src/app');
const { sequelize } = require('../../src/models');

afterEach(() => { jest.restoreAllMocks(); });
afterAll(() => sequelize.close());

test('health дає 200, коли база доступна', async () => {
  jest.spyOn(sequelize, 'authenticate').mockResolvedValue();

  const res = await request(app).get('/api/health');

  expect(res.status).toBe(200);
  expect(res.body.database).toBe('connected');
});

test('health дає 503, коли бази немає', async () => {
  jest.spyOn(sequelize, 'authenticate').mockRejectedValue(new Error('connect ECONNREFUSED'));

  const res = await request(app).get('/api/health');

  expect(res.status).toBe(503);
  expect(res.body.database).toBe('disconnected');
});
