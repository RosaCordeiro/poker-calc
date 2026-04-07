/**
 * Deck module - manages a 52-card deck with card removal and tracking
 */

import { Card, createCard } from './card';

export interface Deck {
  readonly cards: Card[];
}

/**
 * Create a new standard 52-card deck with all cards in order
 * @returns A full deck with cards sorted by suit then rank
 */
export function createDeck(): Deck {
  const cards: Card[] = [];
  const suits = ['s', 'h', 'd', 'c'] as const;
  const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'] as const;

  for (const suit of suits) {
    for (const rank of ranks) {
      cards.push(createCard(`${rank}${suit}`));
    }
  }

  return { cards };
}

/**
 * Create a new deck with specified cards removed
 * Does not modify the original deck
 * @param deck - The deck to remove cards from
 * @param cardStrs - Array of card strings to remove (e.g., ['As', '2h'])
 * @returns A new deck with the specified cards removed
 * @throws Error if a card cannot be found in the deck
 */
export function removeCards(deck: Deck, cardStrs: string[]): Deck {
  const cardIdsToRemove = new Set(cardStrs);
  const remainingCards: Card[] = [];

  for (const card of deck.cards) {
    if (cardIdsToRemove.has(card.id)) {
      cardIdsToRemove.delete(card.id);
    } else {
      remainingCards.push(card);
    }
  }

  // Check if any cards were not found
  if (cardIdsToRemove.size > 0) {
    const notFound = Array.from(cardIdsToRemove)[0];
    throw new Error(`Card not found in deck: ${notFound}`);
  }

  return { cards: remainingCards };
}

/**
 * Get the number of cards remaining in the deck
 * @param deck - The deck to check
 * @returns Number of cards in the deck
 */
export function cardsRemaining(deck: Deck): number {
  return deck.cards.length;
}
