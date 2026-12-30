
import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { uploadPhoto } from '../config/upload.js';
import {
  uploadPhotoController,
  getPhotosController
} from '../controllers/photoController.js';

const router = express.Router();

// Public photo feed
router.get('/', getPhotosController);

// Protected photo upload
router.post(
  '/upload',
  protect,
  uploadPhoto,
  uploadPhotoController
);

export default router;
