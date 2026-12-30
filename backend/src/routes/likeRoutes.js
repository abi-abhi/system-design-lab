import express from 'express';
import { protect } from '../middleware/authMiddleware.js';

import {
  likePhoto,
  unlikePhoto,
  getLikeCount
} from '../controllers/likeController.js';

const router = express.Router();

// Public: get the number of likes.
router.get('/:photoId', getLikeCount);

// Protected: like a photo.
router.post('/:photoId', protect, likePhoto);

// Protected: unlike a photo.
router.delete('/:photoId', protect, unlikePhoto);

export default router;