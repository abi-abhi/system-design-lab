
import mongoose from 'mongoose';
import Photo from '../models/Photo.js';
import Like from '../models/Like.js';

export async function likePhoto(req, res) {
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

    try {
      await Like.create({
        photo: photoId,
        user: req.user.userId
      });
    } catch (error) {
      if (error.code !== 11000) {
        throw error;
      }
    }

    const likeCount = await Like.countDocuments({
      photo: photoId
    });

    return res.status(200).json({
      message: 'Photo liked',
      liked: true,
      likeCount
    });
  } catch (error) {
    console.error('Like photo error:', error.message);

    return res.status(500).json({
      message: 'Failed to like photo'
    });
  }
}

export async function unlikePhoto(req, res) {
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

    await Like.deleteOne({
      photo: photoId,
      user: req.user.userId
    });

    const likeCount = await Like.countDocuments({
      photo: photoId
    });

    return res.status(200).json({
      message: 'Photo unliked',
      liked: false,
      likeCount
    });
  } catch (error) {
    console.error('Unlike photo error:', error.message);

    return res.status(500).json({
      message: 'Failed to unlike photo'
    });
  }
}

export async function getLikeCount(req, res) {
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

    const likeCount = await Like.countDocuments({
      photo: photoId
    });

    let liked = false;

    if (req.user?.userId) {
      liked = Boolean(await Like.exists({
        photo: photoId,
        user: req.user.userId
      }));
    }

    return res.status(200).json({
      photoId,
      likeCount,
      liked
    });
  } catch (error) {
    console.error('Get like count error:', error.message);

    return res.status(500).json({
      message: 'Failed to get like count'
    });
  }
}
