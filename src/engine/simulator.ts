/**
 * Simulator - Monte Carlo simulation engine for poker win probability
 * Calculates win/loss/tie probability by running simulated games
 */

import { Card } from './card';
import { createDeck, removeCards } from './deck';
import { evaluateHand, compareHands, getBestHand } from './hand-evaluator';

export interface SimulationResult {
  wins: number;
  losses: number;
  ties: number;
  totalGames: number;
}

/**
 * Simulate a single poker game
 * @param holeCards - Main player's 2 hole cards
 * @param communityCards - 3-5 community cards (flop, turn, river)
 * @param numPlayers - Number of players (2-10)
 * @returns Simulation result (wins, losses, ties for main player vs random opponents)
 */
export function simulateGame(
  holeCards: Card[],
  communityCards: Card[],
  numPlayers: number
): SimulationResult {
  validateInput(holeCards, communityCards, numPlayers);

  // Complete the community cards to 5 (fill river if needed)
  const completeCommunityCards = completeBoard(holeCards, communityCards);

  // Get remaining deck
  const usedCards = [...holeCards, ...completeCommunityCards];
  let deck = createDeck();
  for (const card of usedCards) {
    deck = removeCards(deck, [card.id]);
  }

  // Create random hands for other players
  const result: SimulationResult = {
    wins: 0,
    losses: 0,
    ties: 0,
    totalGames: 1,
  };

  const mainPlayerHand = getBestHand([
    ...holeCards,
    ...completeCommunityCards,
  ]);

  // Simulate opponent hands
  let deckCards = [...deck.cards];
  let opponentWins = 0;
  let ties = 0;

  for (let i = 1; i < numPlayers; i++) {
    // Take 2 random cards for this opponent
    const opponentHoleIndex1 = Math.floor(Math.random() * deckCards.length);
    const opponentCard1 = deckCards[opponentHoleIndex1];
    deckCards.splice(opponentHoleIndex1, 1);

    const opponentHoleIndex2 = Math.floor(Math.random() * deckCards.length);
    const opponentCard2 = deckCards[opponentHoleIndex2];
    deckCards.splice(opponentHoleIndex2, 1);

    const opponentHand = getBestHand([
      opponentCard1,
      opponentCard2,
      ...completeCommunityCards,
    ]);

    const comparison = compareHands(mainPlayerHand, opponentHand);
    if (comparison < 0) {
      opponentWins++;
    } else if (comparison === 0) {
      ties++;
    }
  }

  if (opponentWins > 0) {
    result.losses = 1;
  } else if (ties > 0) {
    result.ties = 1;
  } else {
    result.wins = 1;
  }

  return result;
}

/**
 * Calculate win probability through multiple simulations
 * @param holeCards - Main player's 2 hole cards
 * @param communityCards - 3-5 community cards
 * @param numPlayers - Number of players (2-10)
 * @param numRounds - Number of simulation rounds (1+)
 * @returns Win probability as percentage (0-100)
 */
export function calculateWinProbability(
  holeCards: Card[],
  communityCards: Card[],
  numPlayers: number,
  numRounds: number
): number {
  validateInput(holeCards, communityCards, numPlayers);

  if (numRounds < 1) {
    throw new Error('Number of rounds must be at least 1');
  }

  let totalWins = 0;
  let totalTies = 0;

  for (let i = 0; i < numRounds; i++) {
    const result = simulateGame(holeCards, communityCards, numPlayers);
    totalWins += result.wins;
    totalTies += result.ties;
  }

  // Win probability = (wins + 0.5 * ties) / total
  const winProbability = (totalWins + 0.5 * totalTies) / numRounds;
  return Math.round(winProbability * 100 * 100) / 100; // Round to 2 decimals
}

// ============ Helper Functions ============

function validateInput(
  holeCards: Card[],
  communityCards: Card[],
  numPlayers: number
): void {
  if (holeCards.length !== 2) {
    throw new Error('Must provide exactly 2 hole cards');
  }

  if (communityCards.length < 3 || communityCards.length > 5) {
    throw new Error('Must provide 3-5 community cards');
  }

  if (numPlayers < 2 || numPlayers > 10) {
    throw new Error('Number of players must be between 2 and 10');
  }

  // Check for duplicate cards
  const allCards = [...holeCards, ...communityCards];
  const cardIds = allCards.map((c) => c.id);
  const uniqueCardIds = new Set(cardIds);

  if (uniqueCardIds.size !== allCards.length) {
    throw new Error('Duplicate cards detected');
  }
}

function completeBoard(
  holeCards: Card[],
  communityCards: Card[]
): Card[] {
  if (communityCards.length === 5) {
    return communityCards;
  }

  // For partial boards (flop/turn), fill with random cards
  let deck = createDeck();

  // Remove known cards (both hole and community)
  for (const card of holeCards) {
    deck = removeCards(deck, [card.id]);
  }
  for (const card of communityCards) {
    deck = removeCards(deck, [card.id]);
  }

  const complete = [...communityCards];
  const remainingCards = [...deck.cards];

  while (complete.length < 5) {
    const randomIndex = Math.floor(Math.random() * remainingCards.length);
    const card = remainingCards[randomIndex];
    complete.push(card);
    remainingCards.splice(randomIndex, 1);
  }

  return complete;
}
