/**
 * Tests for Hand Evaluator - evaluates poker hands
 */

import { Card, createCard } from '../../src/engine/card';
import {
  HandRank,
  Hand,
  evaluateHand,
  compareHands,
  getBestHand,
} from '../../src/engine/hand-evaluator';

describe('Hand Evaluator', () => {
  describe('HandRank enum', () => {
    it('should have correct rank values in descending order', () => {
      expect(HandRank.RoyalFlush).toBeGreaterThan(HandRank.StraightFlush);
      expect(HandRank.StraightFlush).toBeGreaterThan(HandRank.FourOfAKind);
      expect(HandRank.FourOfAKind).toBeGreaterThan(HandRank.FullHouse);
      expect(HandRank.FullHouse).toBeGreaterThan(HandRank.Flush);
      expect(HandRank.Flush).toBeGreaterThan(HandRank.Straight);
      expect(HandRank.Straight).toBeGreaterThan(HandRank.ThreeOfAKind);
      expect(HandRank.ThreeOfAKind).toBeGreaterThan(HandRank.TwoPair);
      expect(HandRank.TwoPair).toBeGreaterThan(HandRank.OnePair);
      expect(HandRank.OnePair).toBeGreaterThan(HandRank.HighCard);
    });
  });

  describe('evaluateHand - High Card', () => {
    it('should evaluate high card (Ace)', () => {
      const hand = [
        createCard('As'),
        createCard('Kd'),
        createCard('Qh'),
        createCard('Jc'),
        createCard('9s'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.HighCard);
      expect(evaluated.hand).toEqual(hand);
    });

    it('should evaluate high card (King)', () => {
      const hand = [
        createCard('Ks'),
        createCard('Qd'),
        createCard('Jh'),
        createCard('Tc'),
        createCard('8s'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.HighCard);
    });
  });

  describe('evaluateHand - One Pair', () => {
    it('should evaluate pair of Aces', () => {
      const hand = [
        createCard('As'),
        createCard('Ad'),
        createCard('Kh'),
        createCard('Qc'),
        createCard('Js'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.OnePair);
    });

    it('should evaluate pair of Twos', () => {
      const hand = [
        createCard('2s'),
        createCard('2d'),
        createCard('Ah'),
        createCard('Kc'),
        createCard('Qs'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.OnePair);
    });
  });

  describe('evaluateHand - Two Pair', () => {
    it('should evaluate two pair', () => {
      const hand = [
        createCard('As'),
        createCard('Ad'),
        createCard('Kh'),
        createCard('Kc'),
        createCard('Qs'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.TwoPair);
    });
  });

  describe('evaluateHand - Three of a Kind', () => {
    it('should evaluate three of a kind', () => {
      const hand = [
        createCard('As'),
        createCard('Ad'),
        createCard('Ah'),
        createCard('Kc'),
        createCard('Qs'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.ThreeOfAKind);
    });
  });

  describe('evaluateHand - Straight', () => {
    it('should evaluate straight (Ace high)', () => {
      const hand = [
        createCard('As'),
        createCard('Kd'),
        createCard('Qh'),
        createCard('Jc'),
        createCard('Ts'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.Straight);
    });

    it('should evaluate straight (Five high - wheel)', () => {
      const hand = [
        createCard('5s'),
        createCard('4d'),
        createCard('3h'),
        createCard('2c'),
        createCard('As'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.Straight);
    });

    it('should evaluate straight (9 high)', () => {
      const hand = [
        createCard('9s'),
        createCard('8d'),
        createCard('7h'),
        createCard('6c'),
        createCard('5s'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.Straight);
    });
  });

  describe('evaluateHand - Flush', () => {
    it('should evaluate flush', () => {
      const hand = [
        createCard('As'),
        createCard('Ks'),
        createCard('Qs'),
        createCard('Js'),
        createCard('9s'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.Flush);
    });

    it('should evaluate flush (mixed ranks)', () => {
      const hand = [
        createCard('2h'),
        createCard('4h'),
        createCard('6h'),
        createCard('8h'),
        createCard('Th'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.Flush);
    });
  });

  describe('evaluateHand - Full House', () => {
    it('should evaluate full house', () => {
      const hand = [
        createCard('As'),
        createCard('Ad'),
        createCard('Ah'),
        createCard('Kc'),
        createCard('Ks'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.FullHouse);
    });

    it('should evaluate full house (different combination)', () => {
      const hand = [
        createCard('2s'),
        createCard('2d'),
        createCard('2h'),
        createCard('3c'),
        createCard('3s'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.FullHouse);
    });
  });

  describe('evaluateHand - Four of a Kind', () => {
    it('should evaluate four of a kind', () => {
      const hand = [
        createCard('As'),
        createCard('Ad'),
        createCard('Ah'),
        createCard('Ac'),
        createCard('Ks'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.FourOfAKind);
    });
  });

  describe('evaluateHand - Straight Flush', () => {
    it('should evaluate straight flush', () => {
      const hand = [
        createCard('9s'),
        createCard('8s'),
        createCard('7s'),
        createCard('6s'),
        createCard('5s'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.StraightFlush);
    });

    it('should evaluate straight flush (wheel)', () => {
      const hand = [
        createCard('5h'),
        createCard('4h'),
        createCard('3h'),
        createCard('2h'),
        createCard('Ah'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.StraightFlush);
    });
  });

  describe('evaluateHand - Royal Flush', () => {
    it('should evaluate royal flush (spades)', () => {
      const hand = [
        createCard('As'),
        createCard('Ks'),
        createCard('Qs'),
        createCard('Js'),
        createCard('Ts'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.RoyalFlush);
    });

    it('should evaluate royal flush (hearts)', () => {
      const hand = [
        createCard('Ah'),
        createCard('Kh'),
        createCard('Qh'),
        createCard('Jh'),
        createCard('Th'),
      ];
      const evaluated = evaluateHand(hand);

      expect(evaluated.rank).toBe(HandRank.RoyalFlush);
    });
  });

  describe('compareHands', () => {
    it('should determine winner when ranks differ', () => {
      const hand1 = [
        createCard('As'),
        createCard('Ks'),
        createCard('Qs'),
        createCard('Js'),
        createCard('Ts'),
      ]; // Royal Flush
      const hand2 = [
        createCard('9h'),
        createCard('8h'),
        createCard('7h'),
        createCard('6h'),
        createCard('5h'),
      ]; // Straight Flush

      const winner = compareHands(
        evaluateHand(hand1),
        evaluateHand(hand2)
      );
      expect(winner).toBe(1); // hand1 wins
    });

    it('should determine winner when comparing same rank (pair)', () => {
      const pair_aces = [
        createCard('As'),
        createCard('Ad'),
        createCard('Kh'),
        createCard('Qc'),
        createCard('Js'),
      ];
      const pair_kings = [
        createCard('Ks'),
        createCard('Kd'),
        createCard('Ah'),
        createCard('Qc'),
        createCard('Jh'),
      ];

      const winner = compareHands(
        evaluateHand(pair_aces),
        evaluateHand(pair_kings)
      );
      expect(winner).toBe(1); // pair_aces wins
    });

    it('should determine equal hands', () => {
      const hand1 = [
        createCard('As'),
        createCard('Kd'),
        createCard('Qh'),
        createCard('Jc'),
        createCard('9s'),
      ];
      const hand2 = [
        createCard('Ad'),
        createCard('Kh'),
        createCard('Qc'),
        createCard('Js'),
        createCard('9d'),
      ];

      const result = compareHands(
        evaluateHand(hand1),
        evaluateHand(hand2)
      );
      expect(result).toBe(0); // Tie
    });
  });

  describe('getBestHand', () => {
    it('should find best 5-card hand from 7 cards', () => {
      const sevenCards = [
        createCard('As'),
        createCard('Ks'),
        createCard('Qs'),
        createCard('Js'),
        createCard('Ts'),
        createCard('9d'),
        createCard('8c'),
      ];
      const best = getBestHand(sevenCards);

      expect(best.rank).toBe(HandRank.RoyalFlush);
      expect(best.hand.length).toBe(5);
    });

    it('should find best hand from mixed cards', () => {
      const sevenCards = [
        createCard('2s'),
        createCard('2d'),
        createCard('2h'),
        createCard('3c'),
        createCard('3s'),
        createCard('Kd'),
        createCard('Ah'),
      ];
      const best = getBestHand(sevenCards);

      expect(best.rank).toBe(HandRank.FullHouse);
      expect(best.hand.length).toBe(5);
    });

    it('should return high card when no combinations', () => {
      const sevenCards = [
        createCard('As'),
        createCard('Kd'),
        createCard('Qh'),
        createCard('Jc'),
        createCard('9s'),
        createCard('7d'),
        createCard('5c'),
      ];
      const best = getBestHand(sevenCards);

      expect(best.rank).toBe(HandRank.HighCard);
    });

    it('should allow 5-7 cards', () => {
      const fiveCards = [
        createCard('As'),
        createCard('Kd'),
        createCard('Qh'),
        createCard('Jc'),
        createCard('9s'),
      ];
      expect(() => getBestHand(fiveCards)).not.toThrow();

      const sevenCards = [
        createCard('As'),
        createCard('Kd'),
        createCard('Qh'),
        createCard('Jc'),
        createCard('9s'),
        createCard('7d'),
        createCard('5c'),
      ];
      expect(() => getBestHand(sevenCards)).not.toThrow();
    });

    it('should reject fewer than 5 cards', () => {
      const fourCards = [
        createCard('As'),
        createCard('Kd'),
        createCard('Qh'),
        createCard('Jc'),
      ];

      expect(() => getBestHand(fourCards)).toThrow();
    });

    it('should reject more than 7 cards', () => {
      const eightCards = [
        createCard('As'),
        createCard('Kd'),
        createCard('Qh'),
        createCard('Jc'),
        createCard('9s'),
        createCard('7d'),
        createCard('5c'),
        createCard('3h'),
      ];

      expect(() => getBestHand(eightCards)).toThrow();
    });
  });
});
