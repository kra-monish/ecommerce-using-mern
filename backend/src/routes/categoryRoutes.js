import express from 'express';
import { categoryRules, createCategory, deleteCategory, getCategories, updateCategory } from '../controllers/categoryController.js';
import { admin, protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.get('/', getCategories);
router.post('/', protect, admin, categoryRules, validate, createCategory);
router.put('/:id', protect, admin, categoryRules, validate, updateCategory);
router.delete('/:id', protect, admin, deleteCategory);

export default router;
