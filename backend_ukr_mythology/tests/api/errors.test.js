const request = require('supertest');
const app = require('../../src/app');
const { MythologicalObject, sequelize } = require('../../src/models');

const URL = '/api/mythological-objects';
afterAll(() => sequelize.close());

test('некоректний JSON дає 400 без тексту парсера', async () => {
  const res = await request(app).post(URL).set('Content-Type', 'application/json').send('{"name":');

  expect(res.status).toBe(400);
  expect(res.body).toEqual({ message: 'Некоректний JSON у тілі запиту' });
});

test('завелике тіло дає 413', async () => {
  const res = await request(app).post(URL).send({ name: 'а'.repeat(1024 * 1024) });

  expect(res.status).toBe(413);
  expect(res.body.message).toBe('Тіло запиту завелике');
});

test('пошкоджене кодування в адресі дає 400 із загальним текстом', async () => {
  const res = await request(app).get(`${URL}/%E0%A4%A`);

  expect(res.status).toBe(400);
  expect(res.body.message).toBe('Некоректний запит');
});

// Випадки, які знайшов OWASP ZAP і перевірка суміжних полів: раніше сервер відповідав 500
describe('некоректні дані об\'єкта дають 400, а не 500', () => {
  const valid = {
    name: 'Домовик', type: 'Дух', shortDescription: 'Дух-охоронець оселі.', description: 'Домовик живе в хаті.',
  };
  const post = (extra) => request(app).post(URL).set('X-API-Key', 'test-key').send({ ...valid, ...extra });

  beforeAll(() => { process.env.ADMIN_API_KEY = 'test-key'; });
  afterEach(() => { jest.restoreAllMocks(); });

  test.each([
    ['опис понад 10000 символів', { description: 'а'.repeat(10001) }],
    ['символи понад 5000 символів', { symbols: 'а'.repeat(5001) }],
    ['об\'єкт замість тексту', { symbols: { a: 1 } }],
    ['список замість назви', { name: ['аа', 'бб'] }],
    ['адреса зображення понад 500 символів', { imageUrl: `https://example.com/${'a'.repeat(500)}` }],
    ['адреса зображення не http(s)', { imageUrl: 'ftp://example.com/a.jpg' }],
  ])('%s', async (_, extra) => {
    const create = jest.spyOn(MythologicalObject, 'create');

    const res = await post(extra);

    expect(res.status).toBe(400);
    expect(create).not.toHaveBeenCalled();
  });

  test('номер неіснуючої категорії', async () => {
    const error = Object.assign(new Error('foreign key constraint fails'), { name: 'SequelizeForeignKeyConstraintError' });
    jest.spyOn(MythologicalObject, 'create').mockRejectedValue(error);

    const res = await post({ categoryId: 999 });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Категорії або регіону з таким номером немає');
  });
});
