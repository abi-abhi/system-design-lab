import express from 'express';
import { protect } from '../middleware/authMiddleware.js';

import {
  addComment,
  getComments,
  deleteComment
} from '../controllers/commentController.js';

const router = express.Router();

// Public: get comments for a photo.
router.get('/:photoId', getComments);

// Protected: add a comment.
router.post('/:photoId', protect, addComment);

// Protected: delete your own comment.
router.delete('/:commentId', protect, deleteComment);

export default router;