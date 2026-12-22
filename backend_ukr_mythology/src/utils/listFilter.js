const { Op } = require('sequelize');

const SEARCH_FIELDS = ['name', 'shortDescription', 'description'];

// Чиста функція: перетворює параметри запиту каталогу на умову where для Sequelize.
function buildListFilter({ search, type, categoryId, regionId } = {}) {
  // Публічний API показує лише опубліковані записи.
  const where = { isPublished: true };
  if (search) {
    where[Op.or] = SEARCH_FIELDS.map((field) => ({ [field]: { [Op.like]: `%${search}%` } }));
  }
  if (type) where.type = type;
  if (categoryId) where.categoryId = categoryId;
  if (regionId) where.regionId = regionId;
  return where;
}

module.exports = { buildListFilter };
