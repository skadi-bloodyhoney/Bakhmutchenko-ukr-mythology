const { Op } = require('sequelize');
const { MythologicalObject, Category, Region, Source } = require('../models');

const include = [Category, Region, Source];

async function getAll(req, res, next) {
  try {
    const { search, type, categoryId, regionId, published } = req.query;
    const where = {};
    if (search) {where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { shortDescription: { [Op.like]: `%${search}%` } },
      { description: { [Op.like]: `%${search}%` } }
    ];}
    if (type) where.type = type;
    if (categoryId) where.categoryId = categoryId;
    if (regionId) where.regionId = regionId;
    if (published !== undefined) where.isPublished = published === 'true';

    const items = await MythologicalObject.findAll({
      where, include, order: [['name', 'ASC']]
    });
    res.json({ count: items.length, data: items });
  } catch (err) { next(err); }
}

async function getById(req, res, next) {
  try {
    const item = await MythologicalObject.findByPk(req.params.id, { include });
    if (!item) return res.status(404).json({ message: 'Об’єкт не знайдено' });
    res.json(item);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const item = await MythologicalObject.create(req.body);
    const created = await MythologicalObject.findByPk(item.id, { include });
    res.status(201).json(created);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const item = await MythologicalObject.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Об’єкт не знайдено' });
    await item.update(req.body);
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
