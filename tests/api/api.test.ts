/**
 * Tests for Express API - Poker probability endpoints
 */

import request from 'supertest';
import { createApp } from '../../src/api/app';

describe('Poker API', () => {
  let app: any;

  beforeAll(() => {
    app = createApp();
  });

  describe('POST /api/calculate-probability', () => {
    it('should calculate win probability', async () => {
      const response = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          communityCards: ['Qs', 'Jh', 'Tc', '9s', '8d'],
          numPlayers: 2,
          numRounds: 100,
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('probability');
      expect(response.body.probability).toBeGreaterThanOrEqual(0);
      expect(response.body.probability).toBeLessThanOrEqual(100);
    });

    it('should return error for missing fields', async () => {
      const response = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          // Missing communityCards, numPlayers, numRounds
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('should return error for invalid card format', async () => {
      const response = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['XX', 'Kd'],
          communityCards: ['Qs', 'Jh', 'Tc', '9s', '8d'],
          numPlayers: 2,
          numRounds: 100,
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('should return error for invalid player count', async () => {
      const response = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          communityCards: ['Qs', 'Jh', 'Tc', '9s', '8d'],
          numPlayers: 1, // Invalid
          numRounds: 100,
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('should handle pre-flop (no community cards)', async () => {
      const response = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          communityCards: [],
          numPlayers: 2,
          numRounds: 100,
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('probability');
    });

    it('should return error for too many community cards', async () => {
      const response = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          communityCards: ['Qs', 'Jh', 'Tc', '9s', '8d', '7d'], // 6 cards - too many
          numPlayers: 2,
          numRounds: 100,
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });

    it('should handle different player counts', async () => {
      for (let players = 2; players <= 6; players++) {
        const response = await request(app)
          .post('/api/calculate-probability')
          .send({
            holeCards: ['As', 'Kd'],
            communityCards: ['Qs', 'Jh', 'Tc', '9s', '8d'],
            numPlayers: players,
            numRounds: 100,
          });

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('probability');
      }
    });

    it('should handle different community card counts', async () => {
      // Pre-flop (0 cards)
      const response0 = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          communityCards: [],
          numPlayers: 2,
          numRounds: 100,
        });

      expect(response0.status).toBe(200);

      const response3 = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          communityCards: ['Qs', 'Jh', 'Tc'],
          numPlayers: 2,
          numRounds: 100,
        });

      expect(response3.status).toBe(200);

      const response4 = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          communityCards: ['Qs', 'Jh', 'Tc', '9s'],
          numPlayers: 2,
          numRounds: 100,
        });

      expect(response4.status).toBe(200);

      const response5 = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          communityCards: ['Qs', 'Jh', 'Tc', '9s', '8d'],
          numPlayers: 2,
          numRounds: 100,
        });

      expect(response5.status).toBe(200);
    });

    it('should include metadata in response', async () => {
      const response = await request(app)
        .post('/api/calculate-probability')
        .send({
          holeCards: ['As', 'Kd'],
          communityCards: ['Qs', 'Jh', 'Tc', '9s', '8d'],
          numPlayers: 2,
          numRounds: 100,
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('probability');
      expect(response.body).toHaveProperty('numPlayers');
      expect(response.body).toHaveProperty('numRounds');
      expect(response.body.numPlayers).toBe(2);
      expect(response.body.numRounds).toBe(100);
    });
  });

  describe('GET /health', () => {
    it('should return health check', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status');
      expect(response.body.status).toBe('ok');
    });
  });

  describe('Error handling', () => {
    it('should handle 404 routes', async () => {
      const response = await request(app).get('/nonexistent');

      expect(response.status).toBe(404);
    });
  });
});
