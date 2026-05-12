import express from 'express';
import { login, loginRules, me, signup, signupRules, toggleWishlist, updateProfile } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.post('/signup', signupRules, validate, signup);
router.post('/login', loginRules, validate, login);
router.get('/me', protect, me);
router.put('/profile', protect, updateProfile);
router.patch('/wishlist/:productId', protect, toggleWishlist);

export default router;
