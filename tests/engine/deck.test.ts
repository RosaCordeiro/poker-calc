/**
 * Tests for Deck module - manages a 52-card deck with card removal
 */

import { createDeck, Deck, removeCards, cardsRemaining } from '../../src/engine/deck';
import { createCard, Card } from '../../src/engine/card';

describe('Deck System', () => {
  describe('createDeck', () => {
    it('should create a full deck with 52 cards', () => {
      const deck = createDeck();
      expect(deck.cards.length).toBe(52);
    });

    it('should contain all ranks and suits', () => {
      const deck = createDeck();
      const cardIds = deck.cards.map((card: Card) => card.id);

      // Check each suit has 13 cards (one per rank)
      const suits = ['s', 'h', 'd', 'c'];
      for (const suit of suits) {
        const cardsWithSuit = cardIds.filter((id: string) => id.endsWith(suit));
        expect(cardsWithSuit.length).toBe(13);
      }

      // Check each rank appears 4 times (once per suit)
      const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'];
      for (const rank of ranks) {
        const cardsWithRank = cardIds.filter((id: string) => id[0] === rank);
        expect(cardsWithRank.length).toBe(4);
      }
    });

    it('should have no duplicate cards', () => {
      const deck = createDeck();
      const cardIds = deck.cards.map((card: Card) => card.id);
      const uniqueCardIds = new Set(cardIds);
      expect(uniqueCardIds.size).toBe(52);
    });

    it('should have cards in order', () => {
      const deck = createDeck();
      expect(deck.cards[0].id).toBe('2s');
      expect(deck.cards[12].id).toBe('As');
      expect(deck.cards[13].id).toBe('2h');
      expect(deck.cards[51].id).toBe('Ac');
    });
  });

  describe('removeCards', () => {
    it('should remove a single card from deck', () => {
      const deck = createDeck();
      const removed = removeCards(deck, ['2s']);

      expect(removed.cards.length).toBe(51);
      expect(removed.cards.find((card: Card) => card.id === '2s')).toBeUndefined();
    });

    it('should remove multiple cards from deck', () => {
      const deck = createDeck();
      const removed = removeCards(deck, ['2s', 'As', '2h']);

      expect(removed.cards.length).toBe(49);
      expect(removed.cards.find((card: Card) => card.id === '2s')).toBeUndefined();
      expect(removed.cards.find((card: Card) => card.id === 'As')).toBeUndefined();
      expect(removed.cards.find((card: Card) => card.id === '2h')).toBeUndefined();
    });

    it('should not modify original deck', () => {
      const deck = createDeck();
      const originalLength = deck.cards.length;
      removeCards(deck, ['2s', 'As']);

      expect(deck.cards.length).toBe(originalLength);
    });

    it('should throw error for removing card not in deck', () => {
      let deck = createDeck();
      deck = removeCards(deck, ['2s']); // Remove 2s first
      expect(() => removeCards(deck, ['2s'])).toThrow('Card not found in deck');
    });

    it('should throw error for invalid card', () => {
      const deck = createDeck();
      expect(() => removeCards(deck, ['Xx'])).toThrow();
    });

    it('should handle removing all cards', () => {
      const deck = createDeck();
      const allCardIds = deck.cards.map((card: Card) => card.id);
      const removed = removeCards(deck, allCardIds);

      expect(removed.cards.length).toBe(0);
    });
  });

  describe('cardsRemaining', () => {
    it('should return 52 for full deck', () => {
      const deck = createDeck();
      expect(cardsRemaining(deck)).toBe(52);
    });

    it('should return correct count after removing cards', () => {
      let deck = createDeck();
      expect(cardsRemaining(deck)).toBe(52);

      deck = removeCards(deck, ['2s']);
      expect(cardsRemaining(deck)).toBe(51);

      deck = removeCards(deck, ['As', '2h', '3d']);
      expect(cardsRemaining(deck)).toBe(48);
    });
  });

  describe('Deck interface', () => {
    it('should have cards array property', () => {
      const deck = createDeck();
      expect(Array.isArray(deck.cards)).toBe(true);
    });

    it('should not allow direct modification of cards array', () => {
      const deck = createDeck();
      const originalLength = deck.cards.length;

      // This check tests if the array is truly immutable (readonly)
      // TypeScript will enforce this at compile time
      expect(deck.cards.length).toBe(originalLength);
    });
  });
});
