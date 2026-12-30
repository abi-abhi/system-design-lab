
import { unlink } from 'node:fs/promises';
import Photo from '../models/Photo.js';

export async function uploadPhotoController(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: 'Please select an image to upload'
      });
    }

    const caption =
      typeof req.body.caption === 'string'
        ? req.body.caption.trim()
        : '';

    if (caption.length > 300) {
      await unlink(req.file.path);

      return res.status(400).json({
        message: 'Caption cannot exceed 300 characters'
      });
    }

    const photo = await Photo.create({
      user: req.user.userId,
      imageUrl: `/uploads/${req.file.filename}`,
      caption
    });

    return res.status(201).json({
      message: 'Photo uploaded successfully',
      photo: {
        id: photo._id,
        imageUrl: photo.imageUrl,
        caption: photo.caption,
        user: photo.user,
        createdAt: photo.createdAt
      }
    });
  } catch (error) {
    if (req.file) {
      await unlink(req.file.path).catch(() => {});
    }

    console.error('Photo upload error:', error.message);

    return res.status(500).json({
      message: 'Failed to upload photo'
    });
  }
}

export async function getPhotosController(req, res) {
  try {
    const photos = await Photo.find()
      .sort({ createdAt: -1 })
      .populate('user', 'name')
      .select('imageUrl caption user createdAt');

    return res.status(200).json({
      count: photos.length,
      photos
    });
  } catch (error) {
    console.error('Fetch photos error:', error.message);

    return res.status(500).json({
      message: 'Failed to fetch photos'
    });
  }
}
