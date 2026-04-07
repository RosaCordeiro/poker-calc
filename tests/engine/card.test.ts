/**
 * Card tests - Test card representation and utilities
 */
import { Card, Rank, Suit, createCard, isValidCard } from '../../src/engine/card';

describe('Card System', () => {
  describe('createCard', () => {
    it('should create a valid card', () => {
      const card = createCard('As');
      expect(card.rank).toBe('A');
      expect(card.suit).toBe('s');
      expect(card.id).toBe('As');
    });

    it('should create card for each rank', () => {
      const ranks: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'];
      ranks.forEach((rank) => {
        const card = createCard(`${rank}h`);
        expect(card.rank).toBe(rank);
      });
    });

    it('should create card for each suit', () => {
      const suits: Suit[] = ['s', 'h', 'd', 'c'];
      suits.forEach((suit) => {
        const card = createCard(`A${suit}`);
        expect(card.suit).toBe(suit);
      });
    });

    it('should throw error for invalid card format', () => {
      expect(() => createCard('invalid')).toThrow('Invalid card format');
      expect(() => createCard('X5')).toThrow('Invalid rank');
    });

    it('should throw error for invalid rank', () => {
      expect(() => createCard('Xs')).toThrow('Invalid rank');
    });

    it('should throw error for invalid suit', () => {
      expect(() => createCard('Ax')).toThrow('Invalid suit');
    });
  });

  describe('isValidCard', () => {
    it('should validate correct card strings', () => {
      expect(isValidCard('As')).toBe(true);
      expect(isValidCard('2h')).toBe(true);
      expect(isValidCard('Kd')).toBe(true);
      expect(isValidCard('Qc')).toBe(true);
    });

    it('should reject invalid card strings', () => {
      expect(isValidCard('invalid')).toBe(false);
      expect(isValidCard('XX')).toBe(false);
      expect(isValidCard('A')).toBe(false);
      expect(isValidCard('Ax')).toBe(false);
    });

    it('should reject cards with invalid ranks', () => {
      expect(isValidCard('Xs')).toBe(false);
      expect(isValidCard('0h')).toBe(false);
    });

    it('should reject cards with invalid suits', () => {
      expect(isValidCard('Ax')).toBe(false);
      expect(isValidCard('A♠')).toBe(false);
    });
  });

  describe('Card equality', () => {
    it('should consider two cards with same rank and suit as equal', () => {
      const card1 = createCard('As');
      const card2 = createCard('As');
      expect(card1.id).toBe(card2.id);
    });

    it('should consider cards with different suits as different', () => {
      const card1 = createCard('As');
      const card2 = createCard('Ah');
      expect(card1.id).not.toBe(card2.id);
    });
  });

  describe('Card string representation', () => {
    it('should have correct id format', () => {
      expect(createCard('2s').id).toBe('2s');
      expect(createCard('Th').id).toBe('Th');
      expect(createCard('Kd').id).toBe('Kd');
      expect(createCard('Ac').id).toBe('Ac');
    });
  });
});
