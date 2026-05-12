import express from 'express';
import {
  createProduct,
  createProductReview,
  deleteProduct,
  getFeaturedProducts,
  getProductById,
  getProducts,
  productRules,
  reviewRules,
  updateProduct
} from '../controllers/productController.js';
import { admin, protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/:id', getProductById);
router.post('/:id/reviews', protect, reviewRules, validate, createProductReview);
router.post('/', protect, admin, productRules, validate, createProduct);
router.put('/:id', protect, admin, productRules, validate, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

export default router;
