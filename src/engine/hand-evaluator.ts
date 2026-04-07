/**
 * Hand Evaluator - Evaluates poker hands and determines winner
 * Critical: All rankings must be correct for game accuracy
 */

import { Card, getRankValue, compareByRank } from './card';

export enum HandRank {
  HighCard = 0,
  OnePair = 100,
  TwoPair = 200,
  ThreeOfAKind = 300,
  Straight = 400,
  Flush = 500,
  FullHouse = 600,
  FourOfAKind = 700,
  StraightFlush = 800,
  RoyalFlush = 900,
}

export interface Hand {
  rank: HandRank;
  hand: Card[];
  tiebreakers: number[]; // For ranking within same hand type
}

/**
 * Evaluate a 5-card poker hand
 * @param hand - Exactly 5 cards
 * @returns Evaluated hand with rank and tiebreakers
 */
export function evaluateHand(hand: Card[]): Hand {
  if (hand.length !== 5) {
    throw new Error('Hand must contain exactly 5 cards');
  }

  // Check in order of strength (highest to lowest)
  if (isRoyalFlush(hand)) {
    return {
      rank: HandRank.RoyalFlush,
      hand,
      tiebreakers: [14], // Ace-high straight flush
    };
  }

  if (isStraightFlush(hand)) {
    const straight = getStraight(hand)!;
    return {
      rank: HandRank.StraightFlush,
      hand,
      tiebreakers: [getHighestRankValue(straight)],
    };
  }

  if (isFourOfAKind(hand)) {
    const ranks = getRankCounts(hand);
    const quad = Object.entries(ranks).find(([, count]) => count === 4)![0];
    const kicker = hand.find((c) => c.rank !== quad)!;
    return {
      rank: HandRank.FourOfAKind,
      hand,
      tiebreakers: [getRankValue(quad as any), getRankValue(kicker.rank)],
    };
  }

  if (isFullHouse(hand)) {
    const ranks = getRankCounts(hand);
    const trip = Object.entries(ranks).find(([, count]) => count === 3)![0];
    const pair = Object.entries(ranks).find(([, count]) => count === 2)![0];
    return {
      rank: HandRank.FullHouse,
      hand,
      tiebreakers: [getRankValue(trip as any), getRankValue(pair as any)],
    };
  }

  if (isFlush(hand)) {
    const sorted = [...hand].sort((a, b) => compareByRank(b, a));
    return {
      rank: HandRank.Flush,
      hand,
      tiebreakers: sorted.map((c) => getRankValue(c.rank)),
    };
  }

  const straight = getStraight(hand);
  if (straight) {
    return {
      rank: HandRank.Straight,
      hand,
      tiebreakers: [getHighestRankValue(straight)],
    };
  }

  if (isThreeOfAKind(hand)) {
    const ranks = getRankCounts(hand);
    const trip = Object.entries(ranks).find(([, count]) => count === 3)![0];
    const kickers = hand
      .filter((c) => c.rank !== trip)
      .sort((a, b) => compareByRank(b, a));
    return {
      rank: HandRank.ThreeOfAKind,
      hand,
      tiebreakers: [
        getRankValue(trip as any),
        ...kickers.map((c) => getRankValue(c.rank)),
      ],
    };
  }

  if (isTwoPair(hand)) {
    const ranks = getRankCounts(hand);
    const pairs = Object.entries(ranks)
      .filter(([, count]) => count === 2)
      .map(([rank]) => rank)
      .sort((a, b) => getRankValue(b as any) - getRankValue(a as any));
    const kicker = hand.find((c) => c.rank !== pairs[0] && c.rank !== pairs[1])!;
    return {
      rank: HandRank.TwoPair,
      hand,
      tiebreakers: [
        getRankValue(pairs[0] as any),
        getRankValue(pairs[1] as any),
        getRankValue(kicker.rank),
      ],
    };
  }

  if (isOnePair(hand)) {
    const ranks = getRankCounts(hand);
    const pair = Object.entries(ranks).find(([, count]) => count === 2)![0];
    const kickers = hand
      .filter((c) => c.rank !== pair)
      .sort((a, b) => compareByRank(b, a));
    return {
      rank: HandRank.OnePair,
      hand,
      tiebreakers: [
        getRankValue(pair as any),
        ...kickers.map((c) => getRankValue(c.rank)),
      ],
    };
  }

  // High card
  const sorted = [...hand].sort((a, b) => compareByRank(b, a));
  return {
    rank: HandRank.HighCard,
    hand,
    tiebreakers: sorted.map((c) => getRankValue(c.rank)),
  };
}

/**
 * Compare two evaluated hands
 * @returns 1 if hand1 wins, -1 if hand2 wins, 0 if tie
 */
export function compareHands(hand1: Hand, hand2: Hand): number {
  if (hand1.rank !== hand2.rank) {
    return hand1.rank > hand2.rank ? 1 : -1;
  }

  // Same rank, compare tiebreakers
  for (let i = 0; i < hand1.tiebreakers.length; i++) {
    if (hand1.tiebreakers[i] !== hand2.tiebreakers[i]) {
      return hand1.tiebreakers[i] > hand2.tiebreakers[i] ? 1 : -1;
    }
  }

  return 0; // Identical hands
}

/**
 * Find the best 5-card hand from 5-7 cards
 * @param cards - 5 to 7 cards
 * @returns Best possible hand
 */
export function getBestHand(cards: Card[]): Hand {
  if (cards.length < 5 || cards.length > 7) {
    throw new Error('Must provide 5-7 cards');
  }

  if (cards.length === 5) {
    return evaluateHand(cards);
  }

  // For 6-7 cards, try all combinations of 5 cards
  const combinations = getAllCombinations(cards, 5);
  let best = evaluateHand(combinations[0]);

  for (let i = 1; i < combinations.length; i++) {
    const candidate = evaluateHand(combinations[i]);
    if (compareHands(candidate, best) > 0) {
      best = candidate;
    }
  }

  return best;
}

// ============ Helper Functions ============

function getRankCounts(hand: Card[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const card of hand) {
    counts[card.rank] = (counts[card.rank] || 0) + 1;
  }
  return counts;
}

function getSuitCounts(hand: Card[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const card of hand) {
    counts[card.suit] = (counts[card.suit] || 0) + 1;
  }
  return counts;
}

function isFlush(hand: Card[]): boolean {
  const suits = getSuitCounts(hand);
  return Object.values(suits).some((count) => count === 5);
}

function getStraight(hand: Card[]): Card[] | null {
  const values = hand
    .map((c) => getRankValue(c.rank))
    .sort((a, b) => b - a);

  // Check for regular straight
  let isStraight = true;
  for (let i = 1; i < 5; i++) {
    if (values[i - 1] - values[i] !== 1) {
      isStraight = false;
      break;
    }
  }
  if (isStraight) return hand;

  // Check for wheel (A-2-3-4-5)
  if (
    values[0] === 14 &&
    values[1] === 5 &&
    values[2] === 4 &&
    values[3] === 3 &&
    values[4] === 2
  ) {
    return hand;
  }

  return null;
}

function isRoyalFlush(hand: Card[]): boolean {
  if (!isFlush(hand)) return false;

  const values = hand.map((c) => getRankValue(c.rank)).sort((a, b) => b - a);
  return (
    values[0] === 14 &&
    values[1] === 13 &&
    values[2] === 12 &&
    values[3] === 11 &&
    values[4] === 10
  );
}

function isStraightFlush(hand: Card[]): boolean {
  return isFlush(hand) && getStraight(hand) !== null;
}

function isFourOfAKind(hand: Card[]): boolean {
  const ranks = getRankCounts(hand);
  return Object.values(ranks).some((count) => count === 4);
}

function isFullHouse(hand: Card[]): boolean {
  const ranks = getRankCounts(hand);
  const counts = Object.values(ranks);
  return counts.includes(3) && counts.includes(2);
}

function isThreeOfAKind(hand: Card[]): boolean {
  const ranks = getRankCounts(hand);
  return Object.values(ranks).some((count) => count === 3);
}

function isTwoPair(hand: Card[]): boolean {
  const ranks = getRankCounts(hand);
  const pairCount = Object.values(ranks).filter((count) => count === 2).length;
  return pairCount === 2;
}

function isOnePair(hand: Card[]): boolean {
  const ranks = getRankCounts(hand);
  return Object.values(ranks).some((count) => count === 2);
}

function getHighestRankValue(hand: Card[]): number {
  return Math.max(...hand.map((c) => getRankValue(c.rank)));
}

function getAllCombinations(cards: Card[], size: number): Card[][] {
  if (size === 1) {
    return cards.map((c) => [c]);
  }

  const combinations: Card[][] = [];
  for (let i = 0; i <= cards.length - size; i++) {
    const head = cards[i];
    const tail = cards.slice(i + 1);
    const tailCombinations = getAllCombinations(tail, size - 1);

    for (const combo of tailCombinations) {
      combinations.push([head, ...combo]);
    }
  }

  return combinations;
}
