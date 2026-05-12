import { body } from 'express-validator';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const orderRules = [
  body('items').isArray({ min: 1 }).withMessage('Order must contain items'),
  body('paymentMethod').optional().isIn(['COD', 'UPI', 'Card']).withMessage('Payment method is invalid'),
  body('shippingAddress.fullName').notEmpty().withMessage('Shipping name is required'),
  body('shippingAddress.line1').notEmpty().withMessage('Address is required'),
  body('shippingAddress.city').notEmpty().withMessage('City is required'),
  body('shippingAddress.state').notEmpty().withMessage('State is required'),
  body('shippingAddress.postalCode').notEmpty().withMessage('Postal code is required'),
  body('shippingAddress.phone').notEmpty().withMessage('Phone number is required')
];

export const createOrder = asyncHandler(async (req, res) => {
  const products = await Product.find({ _id: { $in: req.body.items.map((item) => item.product) } });
  const items = req.body.items.map((item) => {
    const product = products.find((p) => p._id.toString() === item.product);
    if (!product || product.stock < item.quantity) {
      res.status(400);
      throw new Error(`${product?.name || 'Product'} is unavailable`);
    }
    return {
      product: product._id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      quantity: item.quantity
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal >= 5000 ? 0 : 149;
  const tax = Math.round(subtotal * 0.05);
  const paymentMethod = req.body.paymentMethod || 'COD';
  const paymentStatus = req.body.paymentStatus || (paymentMethod === 'COD' ? 'pending' : 'paid');
  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress: req.body.shippingAddress,
    paymentMethod,
    paymentStatus,
    deliveryPartner: req.body.deliveryPartner || {
      name: 'Monish Express',
      phone: '+91 98765 43210',
      eta: '3-5 business days',
      trackingNumber: `MH${Date.now().toString().slice(-8)}`
    },
    subtotal,
    shippingFee,
    tax,
    total: subtotal + shippingFee + tax
  });

  await Promise.all(
    items.map((item) => Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } }))
  );

  res.status(201).json(order);
});

export const myOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    {
      orderStatus: req.body.orderStatus,
      paymentStatus: req.body.paymentStatus,
      deliveryPartner: req.body.deliveryPartner
    },
    { new: true }
  );
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  res.json(order);
});
