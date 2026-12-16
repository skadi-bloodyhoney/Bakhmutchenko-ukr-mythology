const { body, param, query } = require('express-validator');

const idValidation = [param('id').isInt({ min: 1 }).withMessage('ID має бути додатним цілим числом')];

const createValidation = [
  body('name').trim().isLength({ min: 2, max: 180 }).withMessage('Назва має містити від 2 до 180 символів'),
  body('type').trim().isLength({ min: 2, max: 100 }).withMessage('Тип є обов’язковим'),
  body('shortDescription').trim().isLength({ min: 5, max: 500 }).withMessage('Короткий опис має містити від 5 до 500 символів'),
  body('description').trim().isLength({ min: 10 }).withMessage('Опис має містити щонайменше 10 символів'),
  body('imageUrl').optional({ nullable: true }).isURL().withMessage('imageUrl має бути коректною URL-адресою'),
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
