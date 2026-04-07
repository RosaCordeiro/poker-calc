/**
 * Card module - Core card data types and utilities
 */

export type Rank = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'T' | 'J' | 'Q' | 'K' | 'A';
export type Suit = 's' | 'h' | 'd' | 'c';

export interface Card {
  rank: Rank;
  suit: Suit;
  id: string; // e.g., 'As', '2h', 'Kd'
}

const VALID_RANKS: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'];
const VALID_SUITS: Suit[] = ['s', 'h', 'd', 'c'];

/**
 * Create a card from string format
 * @param cardStr - Card string (e.g., 'As', '2h', 'Kd')
 * @returns Card object
 * @throws Error if card string is invalid
 */
export function createCard(cardStr: string): Card {
  // Validate format
  if (typeof cardStr !== 'string' || cardStr.length !== 2) {
    throw new Error('Invalid card format: must be 2 characters (e.g., "As")');
  }

  const rank = cardStr[0] as Rank;
  const suit = cardStr[1] as Suit;

  // Validate rank
  if (!VALID_RANKS.includes(rank)) {
    throw new Error('Invalid rank');
  }

  // Validate suit
  if (!VALID_SUITS.includes(suit)) {
    throw new Error('Invalid suit');
  }

  return {
    rank,
    suit,
    id: cardStr, // Preserve original case
  };
}

/**
 * Check if a card string is valid without throwing
 * @param cardStr - Card string to validate
 * @returns true if valid, false otherwise
 */
export function isValidCard(cardStr: string): boolean {
  if (typeof cardStr !== 'string' || cardStr.length !== 2) {
    return false;
  }

  const rank = cardStr[0] as Rank;
  const suit = cardStr[1] as Suit;

  return VALID_RANKS.includes(rank) && VALID_SUITS.includes(suit);
}

/**
 * Get numeric value of a rank for comparisons
 * @param rank - Card rank
 * @returns Numeric value (2 = 2, T = 10, J = 11, Q = 12, K = 13, A = 14)
 */
export function getRankValue(rank: Rank): number {
  const rankMap: Record<Rank, number> = {
    '2': 2,
    '3': 3,
    '4': 4,
    '5': 5,
    '6': 6,
    '7': 7,
    '8': 8,
    '9': 9,
    'T': 10,
    'J': 11,
    'Q': 12,
    'K': 13,
    'A': 14,
  };
  return rankMap[rank];
}

/**
 * Compare two cards by rank
 * @param card1 - First card
 * @param card2 - Second card
 * @returns Positive if card1 > card2, negative if card1 < card2, 0 if equal
 */
export function compareByRank(card1: Card, card2: Card): number {
  return getRankValue(card1.rank) - getRankValue(card2.rank);
}
