
import express from 'express';
import mongoose from 'mongoose';

const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'degraded',
    service: 'photo-sharing-api',
    database: databaseConnected ? 'connected' : 'disconnected'
  });
});

export default app;
