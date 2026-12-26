const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const {
  getProducts,
  getProductById,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const {
  productBodyRules,
  idParamRule,
  categoryParamRule,
  listQueryRules
} = require('../validators/productValidators');

const router = express.Router();

router.get('/', listQueryRules, getProducts);
router.get('/category/:category', [...categoryParamRule, ...listQueryRules], getProductsByCategory);
router.get('/:id', idParamRule, getProductById);
router.post('/', requireAdmin, productBodyRules, createProduct);
router.put('/:id', requireAdmin, idParamRule, productBodyRules, updateProduct);
router.delete('/:id', requireAdmin, idParamRule, deleteProduct);

module.exports = router;
