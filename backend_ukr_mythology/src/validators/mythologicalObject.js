const { body, param, query } = require('express-validator');

const idValidation = [param('id').isInt({ min: 1 }).withMessage('ID має бути додатним цілим числом')];

const createValidation = [
  body('name').isString().trim().isLength({ min: 2, max: 180 }).withMessage('Назва має містити від 2 до 180 символів'),
  body('type').isString().trim().isLength({ min: 2, max: 100 }).withMessage('Тип є обов’язковим'),
  body('shortDescription').isString().trim().isLength({ min: 5, max: 500 }).withMessage('Короткий опис має містити від 5 до 500 символів'),
  body('description').isString().trim().isLength({ min: 10, max: 10000 }).withMessage('Опис має містити від 10 до 10000 символів'),
  body('imageUrl').optional({ nullable: true }).isURL({ protocols: ['http', 'https'], require_protocol: true }).isLength({ max: 500 })
    .withMessage('imageUrl має бути адресою http(s) до 500 символів'),
  body(['symbols', 'myths']).optional({ nullable: true }).isString().isLength({ max: 5000 })
    .withMessage('Текст має містити до 5000 символів'),
  body('categoryId').optional({ nullable: true }).isInt({ min: 1 }),
  body('regionId').optional({ nullable: true }).isInt({ min: 1 }),
  body('isPublished').optional().isBoolean()
];

const listValidation = [
  query('search').optional().isString().trim().isLength({ max: 100 }).withMessage('Пошуковий запит — до 100 символів'),
  query('categoryId').optional().isInt({ min: 1 }).withMessage('categoryId має бути додатним цілим числом'),
  query('regionId').optional().isInt({ min: 1 }).withMessage('regionId має бути додатним цілим числом'),
  query('type').optional().isString().trim().isLength({ max: 100 })
];

module.exports = { idValidation, createValidation, listValidation };
