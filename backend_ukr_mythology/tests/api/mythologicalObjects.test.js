// Перевіряє маршрути, валідацію та захист без справжньої бази: методи моделі підмінено.
const request = require('supertest');
const app = require('../../src/app');
const { MythologicalObject, sequelize } = require('../../src/models');

const URL = '/api/mythological-objects';
const KEY = 'test-key';
const valid = {
  name: 'Домовик',
  type: 'Дух',
  shortDescription: 'Дух-охоронець оселі.',
  description: 'Домовик живе в хаті та оберігає родину.',
};

beforeAll(() => { process.env.ADMIN_API_KEY = KEY; });
afterEach(() => { jest.restoreAllMocks(); });
afterAll(() => sequelize.close());

describe('GET /api/mythological-objects', () => {
  test('повертає кількість і дані', async () => {
    jest.spyOn(MythologicalObject, 'findAll').mockResolvedValue([{ id: 1, ...valid }]);

    const res = await request(app).get(URL);

    expect(res.status).toBe(200);
    expect(res.body.count).toBe(1);
  });

  test('categoryId=abc дає 400', async () => {
    const res = await request(app).get(`${URL}?categoryId=abc`);

    expect(res.status).toBe(400);
  });

  test('помилка бази дає 500 без технічних деталей', async () => {
    jest.spyOn(MythologicalObject, 'findAll').mockRejectedValue(new Error('ECONNREFUSED db:3306'));

    const res = await request(app).get(URL);

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Внутрішня помилка сервера' });
  });

  test('неіснуючий id дає 404', async () => {
    jest.spyOn(MythologicalObject, 'findOne').mockResolvedValue(null);

    const res = await request(app).get(`${URL}/9999`);

    expect(res.status).toBe(404);
  });
});

describe('POST /api/mythological-objects', () => {
  const post = (body) => request(app).post(URL).set('X-API-Key', KEY).send(body);

  test('створює об’єкт і повертає 201', async () => {
    const create = jest.spyOn(MythologicalObject, 'create').mockResolvedValue({ id: 7 });
    jest.spyOn(MythologicalObject, 'findByPk').mockResolvedValue({ id: 7, ...valid });

    const res = await post({ ...valid, id: 500 });

    expect(res.status).toBe(201);
    expect(res.body.id).toBe(7);
    expect(create.mock.calls[0][1].fields).not.toContain('id');
  });

  test('без ключа повертає 401', async () => {
    const res = await request(app).post(URL).send(valid);

    expect(res.status).toBe(401);
  });

  test('порожні поля дають 400 з переліком помилок', async () => {
    const res = await post({ name: '', type: '', shortDescription: '', description: '' });

    expect(res.status).toBe(400);
    expect(res.body.errors.map((e) => e.path)).toEqual(['name', 'type', 'shortDescription', 'description']);
  });

  test.each([[180, 201], [181, 400]])('назва з %i символів дає %i', async (length, status) => {
    jest.spyOn(MythologicalObject, 'create').mockResolvedValue({ id: 8 });
    jest.spyOn(MythologicalObject, 'findByPk').mockResolvedValue({ id: 8 });

    const res = await post({ ...valid, name: 'а'.repeat(length) });

    expect(res.status).toBe(status);
  });
});

describe('PUT і DELETE', () => {
  test('PUT оновлює наявний об’єкт', async () => {
    const item = { id: 1, update: jest.fn().mockResolvedValue() };
    jest.spyOn(MythologicalObject, 'findByPk').mockResolvedValue(item);

    const res = await request(app).put(`${URL}/1`).set('X-API-Key', KEY).send(valid);

    expect(res.status).toBe(200);
    expect(item.update).toHaveBeenCalledTimes(1);
  });

  test('DELETE видаляє наявний об’єкт', async () => {
    const item = { destroy: jest.fn().mockResolvedValue() };
    jest.spyOn(MythologicalObject, 'findByPk').mockResolvedValue(item);

    const res = await request(app).delete(`${URL}/1`).set('X-API-Key', KEY);

    expect(res.status).toBe(200);
    expect(item.destroy).toHaveBeenCalledTimes(1);
  });

  test('DELETE без ключа дає 401', async () => {
    const res = await request(app).delete(`${URL}/1`);

    expect(res.status).toBe(401);
  });
});

test('невідомий маршрут дає 404', async () => {
  const res = await request(app).get('/api/unknown');

  expect(res.status).toBe(404);
});
