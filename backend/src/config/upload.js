
import multer from 'multer';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

export const UPLOAD_DIR = path.resolve(
  currentDirectory,
  '../../uploads'
);

mkdirSync(UPLOAD_DIR, { recursive: true });

const allowedTypes = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp'
};

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, UPLOAD_DIR);
  },

  filename: (req, file, callback) => {
    const extension = allowedTypes[file.mimetype];

    callback(null, `${randomUUID()}${extension}`);
  }
});

const upload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1
  },

  fileFilter: (req, file, callback) => {
    if (!allowedTypes[file.mimetype]) {
      return callback(
        new Error('Only JPEG, PNG and WebP images are allowed')
      );
    }

    callback(null, true);
  }
});

export function uploadPhoto(req, res, next) {
  upload.single('photo')(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      if (error.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          message: 'Image size must not exceed 5 MB'
        });
      }

      return res.status(400).json({
        message: error.message
      });
    }

    if (error) {
      return res.status(400).json({
        message: error.message
      });
    }

    next();
  });
}
