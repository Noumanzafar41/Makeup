const { body, param, query } = require('express-validator');
const { CATEGORIES } = require('../models/Product');

const productBodyRules = [
  body('name').trim().notEmpty().withMessage('Product name is required.').isLength({ max: 120 }),
  body('brand').trim().notEmpty().withMessage('Brand is required.').isLength({ max: 80 }),
  body('category')
    .trim()
    .isIn(CATEGORIES)
    .withMessage('Please select a valid category.'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a number greater than or equal to 0.'),
  body('description').trim().notEmpty().withMessage('Description is required.').isLength({ max: 2000 }),
  body('shortDescription').optional({ values: 'falsy' }).trim().isLength({ max: 220 }),
  body('image').trim().isURL({ require_protocol: true }).withMessage('A valid image URL is required.'),
  body('affiliateUrl')
    .trim()
    .isURL({ require_protocol: true })
    .withMessage('A valid affiliate purchase URL is required.'),
  body('featured').optional().isBoolean().withMessage('Featured must be true or false.'),
  body('trending').optional().isBoolean(),
  body('bestseller').optional().isBoolean(),
  body('highlights').optional().isArray().withMessage('Highlights must be a list of text items.')
];

const idParamRule = [param('id').isMongoId().withMessage('Invalid product id.')];

const categoryParamRule = [
  param('category')
    .isIn(CATEGORIES)
    .withMessage('Unknown product category.')
];

const listQueryRules = [
  query('search').optional().trim().isLength({ max: 80 }),
  query('category').optional().isIn(CATEGORIES),
  query('sort').optional().isIn(['newest', 'price-asc', 'price-desc', 'name']),
  query('featured').optional().isIn(['true', 'false']),
  query('trending').optional().isIn(['true', 'false']),
  query('bestseller').optional().isIn(['true', 'false']),
  query('minPrice').optional().isFloat({ min: 0 }),
  query('maxPrice').optional().isFloat({ min: 0 }),
  query('limit').optional().isInt({ min: 1, max: 100 })
];

module.exports = {
  productBodyRules,
  idParamRule,
  categoryParamRule,
  listQueryRules
};
