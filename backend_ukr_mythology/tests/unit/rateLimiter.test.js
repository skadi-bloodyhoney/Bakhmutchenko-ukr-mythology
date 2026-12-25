const express = require('express');
const request = require('supertest');
const { createLimiter, limitFrom, isRead } = require('../../src/middleware/rateLimiter');

function appWith(limiter) {
  const app = express();
  app.use(limiter);
  app.all('/', (req, res) => res.json({ ok: true }));
  return app;
}

test('після вичерпання ліміту сервер відповідає 429', async () => {
  const app = appWith(createLimiter(2));

  await request(app).get('/').expect(200);
  await request(app).get('/').expect(200);
  const res = await request(app).get('/');

  expect(res.status).toBe(429);
  expect(res.body.message).toMatch('Забагато запитів');
});

test('ліміт на зміну даних не зачіпає читання', async () => {
  const app = appWith(createLimiter(1, { skip: isRead }));

  await request(app).post('/').expect(200);
  await request(app).post('/').expect(429);
  await request(app).get('/').expect(200);
});

test.each([['50', 50], [undefined, 300], ['abc', 300], ['0', 300], ['-5', 300]])(
  'limitFrom(%s) дає %i', (value, expected) => {
    expect(limitFrom(value, 300)).toBe(expected);
  });
