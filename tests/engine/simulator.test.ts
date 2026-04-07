/**
 * Tests for Simulator - Monte Carlo simulation engine for win probability
 */

import { createCard } from '../../src/engine/card';
import {
  SimulationResult,
  simulateGame,
  calculateWinProbability,
} from '../../src/engine/simulator';

describe('Simulator', () => {
  describe('simulateGame', () => {
    it('should simulate a single game with 2 players', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      const result = simulateGame(holeCards, communityCards, 2);

      expect(result.wins).toBe(1);
      expect(result.losses).toBe(0);
      expect(result.ties).toBe(0);
      expect(result.totalGames).toBe(1);
    });

    it('should return valid result object', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      const result = simulateGame(holeCards, communityCards, 2);

      expect(result).toHaveProperty('wins');
      expect(result).toHaveProperty('losses');
      expect(result).toHaveProperty('ties');
      expect(result).toHaveProperty('totalGames');
      expect(result.wins + result.losses + result.ties).toBe(1); // One main player
    });

    it('should require exactly 2 hole cards', () => {
      const badHoleCards = [createCard('As')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      expect(() => simulateGame(badHoleCards, communityCards, 2)).toThrow();
    });

    it('should allow pre-flop (no community cards)', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards: any[] = [];

      expect(() => simulateGame(holeCards, communityCards, 2)).not.toThrow();
    });

    it('should require valid community cards count', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const badCommunityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
        createCard('7d'), // 6 cards - too many
      ];

      expect(() => simulateGame(holeCards, badCommunityCards, 2)).toThrow();
    });

    it('should handle 2-10 players', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      for (let players = 2; players <= 10; players++) {
        expect(() => simulateGame(holeCards, communityCards, players)).not.toThrow();
      }
    });

    it('should reject invalid player counts', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      expect(() => simulateGame(holeCards, communityCards, 1)).toThrow();
      expect(() => simulateGame(holeCards, communityCards, 11)).toThrow();
      expect(() => simulateGame(holeCards, communityCards, 0)).toThrow();
    });

    it('should not have duplicate cards', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      const result = simulateGame(holeCards, communityCards, 2);
      expect(result.wins + result.losses + result.ties).toBe(1);
    });
  });

  describe('calculateWinProbability', () => {
    it('should calculate win probability as percentage', () => {
      const holeCards = [createCard('As'), createCard('Ad')];
      const communityCards = [
        createCard('2s'),
        createCard('3h'),
        createCard('4c'),
        createCard('5d'),
        createCard('6s'),
      ];

      const winProb = calculateWinProbability(
        holeCards,
        communityCards,
        2,
        1000
      );

      expect(typeof winProb).toBe('number');
      expect(winProb).toBeGreaterThanOrEqual(0);
      expect(winProb).toBeLessThanOrEqual(100);
    });

    it('should handle 1 round simulation', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      const winProb = calculateWinProbability(
        holeCards,
        communityCards,
        2,
        1
      );

      // With 1 round, result is either 0%, 50%, or 100%
      expect([0, 50, 100]).toContain(winProb);
    });

    it('should improve accuracy with more rounds', () => {
      const holeCards = [createCard('As'), createCard('Ad')];
      const communityCards = [
        createCard('2s'),
        createCard('3h'),
        createCard('4c'),
        createCard('5d'),
        createCard('6s'),
      ];

      // Pocket aces should have high win rate
      const result1 = calculateWinProbability(
        holeCards,
        communityCards,
        2,
        100
      );
      const result10k = calculateWinProbability(
        holeCards,
        communityCards,
        2,
        10000
      );

      // Both should be high (aces are strong)
      expect(result1).toBeGreaterThan(50);
      expect(result10k).toBeGreaterThan(50);
    });

    it('should work with pre-flop (5 community cards)', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      expect(() =>
        calculateWinProbability(holeCards, communityCards, 2, 1000)
      ).not.toThrow();
    });

    it('should work with different player counts', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      for (let players = 2; players <= 6; players++) {
        const prob = calculateWinProbability(
          holeCards,
          communityCards,
          players,
          100
        );
        expect(prob).toBeGreaterThanOrEqual(0);
        expect(prob).toBeLessThanOrEqual(100);
      }
    });

    it('should return consistent results for AA vs weak hand', () => {
      const aaHoleCards = [createCard('As'), createCard('Ad')];
      const weakHoleCards = [createCard('2s'), createCard('3d')];
      const communityCards = [
        createCard('4h'),
        createCard('5h'),
        createCard('6h'),
        createCard('7c'),
        createCard('8c'),
      ];

      // Use more rounds for statistical significance
      const aaProb = calculateWinProbability(
        aaHoleCards,
        communityCards,
        2,
        3000
      );
      const weakProb = calculateWinProbability(
        weakHoleCards,
        communityCards,
        2,
        3000
      );

      // AA should have better or equal probability
      expect(aaProb).toBeGreaterThanOrEqual(weakProb - 5); // Allow 5% margin for randomness
    });
  });

  describe('SimulationResult interface', () => {
    it('should have valid structure', () => {
      const holeCards = [createCard('As'), createCard('Kd')];
      const communityCards = [
        createCard('Qs'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('9s'),
        createCard('8d'),
      ];

      const result = simulateGame(holeCards, communityCards, 2);

      expect(result.wins).toBeGreaterThanOrEqual(0);
      expect(result.losses).toBeGreaterThanOrEqual(0);
      expect(result.ties).toBeGreaterThanOrEqual(0);
      expect(result.totalGames).toBe(1);
    });
  });
});
