
import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { optionalAuth } from '../middleware/optionalAuthMiddleware.js';

import {
  likePhoto,
  unlikePhoto,
  getLikeCount
} from '../controllers/likeController.js';

const router = express.Router();

// Public: get like count, with optional login information.
router.get('/:photoId', optionalAuth, getLikeCount);

// Protected: like a photo.
router.post('/:photoId', protect, likePhoto);

// Protected: unlike a photo.
router.delete('/:photoId', protect, unlikePhoto);

export default router;
