import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import photoRoutes from './routes/photoRoutes.js';
import likeRoutes from './routes/likeRoutes.js';
import commentRoutes from './routes/commentRoutes.js';

import { protect } from './middleware/authMiddleware.js';
import { UPLOAD_DIR } from './config/upload.js';

const app = express();

// Allow requests from our React frontend.
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'degraded',
    service: 'photo-sharing-api',
    database: databaseConnected ? 'connected' : 'disconnected'
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Protected authentication check
app.get('/api/auth/check', protect, (req, res) => {
  res.status(200).json({
    message: 'Authentication successful',
    userId: req.user.userId
  });
});

// Photo routes
app.use('/api/photos', photoRoutes);

// Like routes
app.use('/api/likes', likeRoutes);

// Comment routes
app.use('/api/comments', commentRoutes);

// Serve uploaded images
app.use('/uploads', express.static(UPLOAD_DIR));

export default app;