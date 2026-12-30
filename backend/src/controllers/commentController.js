import mongoose from 'mongoose';
import Photo from '../models/Photo.js';
import Comment from '../models/Comment.js';

export async function addComment(req, res) {
  try {
    const { photoId } = req.params;
    const { text } = req.body;

    if (!mongoose.isValidObjectId(photoId)) {
      return res.status(400).json({
        message: 'Invalid photo ID'
      });
    }

    if (typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({
        message: 'Comment text is required'
      });
    }

    const trimmedText = text.trim();

    if (trimmedText.length > 1000) {
      return res.status(400).json({
        message: 'Comment cannot exceed 1000 characters'
      });
    }

    const photoExists = await Photo.exists({ _id: photoId });

    if (!photoExists) {
      return res.status(404).json({
        message: 'Photo not found'
      });
    }

    const comment = await Comment.create({
      photo: photoId,
      user: req.user.userId,
      text: trimmedText
    });

    await comment.populate('user', 'name');

    return res.status(201).json({
      message: 'Comment added successfully',
      comment
    });
  } catch (error) {
    console.error('Add comment error:', error.message);

    return res.status(500).json({
      message: 'Failed to add comment'
    });
  }
}

export async function getComments(req, res) {
  try {
    const { photoId } = req.params;

    if (!mongoose.isValidObjectId(photoId)) {
      return res.status(400).json({
        message: 'Invalid photo ID'
      });
    }

    const photoExists = await Photo.exists({ _id: photoId });

    if (!photoExists) {
      return res.status(404).json({
        message: 'Photo not found'
      });
    }

    const comments = await Comment.find({ photo: photoId })
      .sort({ createdAt: 1 })
      .populate('user', 'name')
      .select('text user photo createdAt');

    return res.status(200).json({
      count: comments.length,
      comments
    });
  } catch (error) {
    console.error('Get comments error:', error.message);

    return res.status(500).json({
      message: 'Failed to get comments'
    });
  }
}

export async function deleteComment(req, res) {
  try {
    const { commentId } = req.params;

    if (!mongoose.isValidObjectId(commentId)) {
      return res.status(400).json({
        message: 'Invalid comment ID'
      });
    }

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({
        message: 'Comment not found'
      });
    }

    if (comment.user.toString() !== req.user.userId) {
      return res.status(403).json({
        message: 'You can only delete your own comments'
      });
    }

    await comment.deleteOne();

    return res.status(200).json({
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    console.error('Delete comment error:', error.message);

    return res.status(500).json({
      message: 'Failed to delete comment'
    });
  }
}