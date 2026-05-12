import express from 'express';
import { uploadProductImage } from '../controllers/uploadController.js';
import { admin, protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/product', protect, admin, upload.single('image'), uploadProductImage);

export default router;
