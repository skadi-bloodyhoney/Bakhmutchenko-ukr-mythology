const { Op } = require('sequelize');
const { buildListFilter } = require('../../src/utils/listFilter');

describe('buildListFilter', () => {
  test('шукає за назвою та обома описами', () => {
    // Arrange
    const query = { search: 'Мавка' };

    // Act
    const where = buildListFilter(query);

    // Assert
    expect(where.isPublished).toBe(true);
    expect(where[Op.or]).toEqual([
      { name: { [Op.like]: '%Мавка%' } },
      { shortDescription: { [Op.like]: '%Мавка%' } },
      { description: { [Op.like]: '%Мавка%' } },
    ]);
  });

  test('не дає відкрити чернетки через параметри запиту', () => {
    // Arrange
    const query = { published: 'false', isPublished: 'false' };

    // Act
    const where = buildListFilter(query);

    // Assert
    expect(where).toEqual({ isPublished: true });
  });

  test('додає тип, категорію та регіон, коли їх передано', () => {
    const where = buildListFilter({ type: 'Божество', categoryId: '2', regionId: '3' });

    expect(where).toEqual({ isPublished: true, type: 'Божество', categoryId: '2', regionId: '3' });
  });

  test('без параметрів повертає лише умову публікації', () => {
    expect(buildListFilter()).toEqual({ isPublished: true });
  });
});
