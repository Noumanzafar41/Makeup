const { validationResult } = require('express-validator');
const Product = require('../models/Product');

function sendValidationError(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      message: errors.array()[0].msg,
      errors: errors.array()
    });
    return true;
  }
  return false;
}

function serializeProduct(product) {
  const data = product.toObject({ virtuals: true });
  data.id = product._id.toString();
  data.createdAt = product.createdAt;
  return data;
}

async function getProducts(req, res, next) {
  try {
    if (sendValidationError(req, res)) return;

    const filter = {};
    const { search, category, featured, trending, bestseller, minPrice, maxPrice, sort, limit } =
      req.query;

    if (category) filter.category = category;
    if (featured === 'true') filter.featured = true;
    if (trending === 'true') filter.trending = true;
    if (bestseller === 'true') filter.bestseller = true;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: regex }, { brand: regex }, { description: regex }, { category: regex }];
    }

    let query = Product.find(filter);

    switch (sort) {
      case 'price-asc':
        query = query.sort({ price: 1 });
        break;
      case 'price-desc':
        query = query.sort({ price: -1 });
        break;
      case 'name':
        query = query.sort({ name: 1 });
        break;
      default:
        query = query.sort({ sortOrder: 1, createdAt: -1 });
    }

    if (limit) {
      query = query.limit(Number(limit));
    }

    const products = await query.exec();
    res.json({
      count: products.length,
      products: products.map(serializeProduct)
    });
  } catch (error) {
    next(error);
  }
}

async function getProductById(req, res, next) {
  try {
    if (sendValidationError(req, res)) return;

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    res.json({ product: serializeProduct(product) });
  } catch (error) {
    next(error);
  }
}

async function getProductsByCategory(req, res, next) {
  try {
    if (sendValidationError(req, res)) return;

    const filter = { category: req.params.category };
    const { sort, minPrice, maxPrice, search } = req.query;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ name: regex }, { brand: regex }, { description: regex }];
    }

    let query = Product.find(filter);
    if (sort === 'price-asc') query = query.sort({ price: 1 });
    else if (sort === 'price-desc') query = query.sort({ price: -1 });
    else if (sort === 'name') query = query.sort({ name: 1 });
    else query = query.sort({ sortOrder: 1, createdAt: -1 });

    const products = await query.exec();
    res.json({
      category: req.params.category,
      count: products.length,
      products: products.map(serializeProduct)
    });
  } catch (error) {
    next(error);
  }
}

async function createProduct(req, res, next) {
  try {
    if (sendValidationError(req, res)) return;

    const product = await Product.create(req.body);
    res.status(201).json({
      message: 'Product created successfully.',
      product: serializeProduct(product)
    });
  } catch (error) {
    next(error);
  }
}

async function updateProduct(req, res, next) {
  try {
    if (sendValidationError(req, res)) return;

    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    res.json({
      message: 'Product updated successfully.',
      product: serializeProduct(product)
    });
  } catch (error) {
    next(error);
  }
}

async function deleteProduct(req, res, next) {
  try {
    if (sendValidationError(req, res)) return;

    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    res.json({ message: 'Product deleted successfully.' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProducts,
  getProductById,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct
};
