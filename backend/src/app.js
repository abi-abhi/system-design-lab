import express from 'express';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import { protect } from './middleware/authMiddleware.js';

const app = express();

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

// Protected route to verify JWT authentication
app.get('/api/auth/check', protect, (req, res) => {
  res.status(200).json({
    message: 'Authentication successful',
    userId: req.user.userId
  });
});

export default app;