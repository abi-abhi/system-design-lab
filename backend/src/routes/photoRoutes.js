
import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { uploadPhoto } from '../config/upload.js';
import { uploadPhotoController } from '../controllers/photoController.js';

const router = express.Router();

router.post(
  '/upload',
  protect,
  uploadPhoto,
  uploadPhotoController
);

export default router;
