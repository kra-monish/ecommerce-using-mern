import { body } from 'express-validator';
import slugify from 'slugify';
import Product from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const productRules = [
  body('name').trim().isLength({ min: 3 }).withMessage('Product name is required'),
  body('description').trim().isLength({ min: 20 }).withMessage('Description must be at least 20 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be valid'),
  body('category').isMongoId().withMessage('Valid category is required'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be valid')
];

export const reviewRules = [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').trim().isLength({ min: 5, max: 800 }).withMessage('Review must be between 5 and 800 characters')
];

const buildProductPayload = (body) => ({
  ...body,
  slug: slugify(body.name, { lower: true, strict: true }),
  images: Array.isArray(body.images) ? body.images : [body.images].filter(Boolean),
  tags: Array.isArray(body.tags) ? body.tags : String(body.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean)
});

export const getProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Math.min(Number(req.query.limit) || 12, 50);
  const skip = (page - 1) * limit;
  const query = { isActive: true };

  if (req.query.category) query.category = req.query.category;
  if (req.query.featured) query.isFeatured = req.query.featured === 'true';
  if (req.query.minPrice || req.query.maxPrice) {
    query.price = {};
    if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
  }
  if (req.query.search) query.$text = { $search: req.query.search };

  const sort = req.query.sort === 'priceAsc' ? { price: 1 } : req.query.sort === 'priceDesc' ? { price: -1 } : { createdAt: -1 };
  const [products, total] = await Promise.all([
    Product.find(query).populate('category').sort(sort).skip(skip).limit(limit),
    Product.countDocuments(query)
  ]);

  res.json({ products, page, pages: Math.ceil(total / limit), total });
});

export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true, isActive: true }).populate('category').limit(8);
  res.json(products);
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category');
  if (!product || !product.isActive) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(buildProductPayload(req.body));
  res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  Object.assign(product, buildProductPayload({ ...product.toObject(), ...req.body }));
  await product.save();
  res.json(product);
});

export const createProductReview = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product || !product.isActive) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = product.reviews.some((review) => review.user?.toString() === req.user._id.toString());
  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You already reviewed this product');
  }

  product.reviews.push({
    user: req.user._id,
    name: req.user.name,
    rating: Number(req.body.rating),
    comment: req.body.comment
  });

  product.numReviews = product.reviews.length;
  product.rating = Number((product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.numReviews).toFixed(1));

  await product.save();
  res.status(201).json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  product.isActive = false;
  await product.save();
  res.json({ message: 'Product archived' });
});
