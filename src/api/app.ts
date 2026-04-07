/**
 * Express app setup and routes
 */

import cors from 'cors';
import express, { Request, Response, NextFunction } from 'express';
import { createCard } from '../engine/card';
import { calculateWinProbability } from '../engine/simulator';

export interface CalculateProbabilityRequest {
  holeCards: string[];
  communityCards: string[];
  numPlayers: number;
  numRounds: number;
}

export interface CalculateProbabilityResponse {
  probability: number;
  numPlayers: number;
  numRounds: number;
}

export function createApp(): express.Application {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Health check
  app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  // Calculate probability endpoint
  app.post(
    '/api/calculate-probability',
    (req: Request, res: Response, next: NextFunction) => {
      try {
        const { holeCards, communityCards, numPlayers, numRounds } =
          req.body as CalculateProbabilityRequest;

        // Validate required fields
        if (
          !holeCards ||
          !communityCards ||
          numPlayers === undefined ||
          numRounds === undefined
        ) {
          return res.status(400).json({
            error: 'Missing required fields: holeCards, communityCards, numPlayers, numRounds',
          });
        }

        // Validate array types
        if (!Array.isArray(holeCards) || !Array.isArray(communityCards)) {
          return res.status(400).json({
            error: 'holeCards and communityCards must be arrays',
          });
        }

        // Validate number types
        if (typeof numPlayers !== 'number' || typeof numRounds !== 'number') {
          return res.status(400).json({
            error: 'numPlayers and numRounds must be numbers',
          });
        }

        // Parse cards
        let parsedHoleCards;
        let parsedCommunityCards;

        try {
          parsedHoleCards = holeCards.map((card: string) => createCard(card));
          parsedCommunityCards = communityCards.map((card: string) =>
            createCard(card)
          );
        } catch (error: any) {
          return res.status(400).json({
            error: `Invalid card format: ${error.message}`,
          });
        }

        // Calculate probability
        let probability;
        try {
          probability = calculateWinProbability(
            parsedHoleCards,
            parsedCommunityCards,
            numPlayers,
            numRounds
          );
        } catch (error: any) {
          return res.status(400).json({
            error: error.message,
          });
        }

        const response: CalculateProbabilityResponse = {
          probability,
          numPlayers,
          numRounds,
        };

        res.json(response);
      } catch (error) {
        next(error);
      }
    }
  );

  // Error handling middleware
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err);
    res.status(500).json({
      error: 'Internal server error',
    });
  });

  // 404 handler
  app.use((req: Request, res: Response) => {
    res.status(404).json({
      error: 'Not found',
    });
  });

  return app;
}
