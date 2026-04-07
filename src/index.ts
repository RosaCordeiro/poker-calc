/**
 * Application entry point
 */

import { createApp } from './api/app';

const PORT = process.env.PORT || 3000;

const app = createApp();

const server = app.listen(PORT, () => {
  console.log(`🎰 Poker Calculator API listening on port ${PORT}`);
  console.log(`📊 POST /api/calculate-probability - Calculate win probability`);
  console.log(`❤️  GET /health - Health check`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});
