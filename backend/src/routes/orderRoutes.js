import express from 'express';
import { createOrder, getOrders, myOrders, orderRules, updateOrderStatus } from '../controllers/orderController.js';
import { admin, protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.post('/', protect, orderRules, validate, createOrder);
router.get('/my', protect, myOrders);
router.get('/', protect, admin, getOrders);
router.put('/:id/status', protect, admin, updateOrderStatus);

export default router;
