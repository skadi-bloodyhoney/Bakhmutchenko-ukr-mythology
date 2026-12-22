const { MythologicalObject, Category, Region, Source } = require('../models');
const { buildListFilter } = require('../utils/listFilter');

const include = [Category, Region, Source];

// Поля, які клієнт може змінювати. id, createdAt, updatedAt задає сервер.
const WRITABLE_FIELDS = [
  'name', 'type', 'shortDescription', 'description', 'imageUrl',
  'symbols', 'myths', 'categoryId', 'regionId', 'isPublished'
];

async function getAll(req, res, next) {
  try {
    const where = buildListFilter(req.query);
    const items = await MythologicalObject.findAll({
      where, include, order: [['name', 'ASC']]
    });
    res.json({ count: items.length, data: items });
  } catch (err) { next(err); }
}

async function getById(req, res, next) {
  try {
    const item = await MythologicalObject.findOne({ where: { id: req.params.id, isPublished: true }, include });
    if (!item) return res.status(404).json({ message: 'Об’єкт не знайдено' });
    res.json(item);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const item = await MythologicalObject.create(req.body, { fields: WRITABLE_FIELDS });
    const created = await MythologicalObject.findByPk(item.id, { include });
    res.status(201).json(created);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const item = await MythologicalObject.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Об’єкт не знайдено' });
    await item.update(req.body, { fields: WRITABLE_FIELDS });
    const updated = await MythologicalObject.findByPk(item.id, { include });
    res.json(updated);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const item = await MythologicalObject.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Об’єкт не знайдено' });
    await item.destroy();
    res.json({ message: 'Об’єкт успішно видалено' });
  } catch (err) { next(err); }
}

module.exports = { getAll, getById, create, update, remove };
