/**
 * Frontend script for Poker Probability Calculator
 * Communicates with Express API backend
 */

const API_BASE_URL = 'http://localhost:3000';

let currentHoleCards = [];
let currentCommunityCards = [];

// Initialize event listeners
document.addEventListener('DOMContentLoaded', () => {
  const calculateBtn = document.getElementById('calculateBtn');
  if (calculateBtn) {
    calculateBtn.addEventListener('click', calculatePreFlop);
  }

  // Allow Enter key to calculate
  document.getElementById('card1')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calculatePreFlop();
  });
  document.getElementById('card2')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calculatePreFlop();
  });
});

async function calculatePreFlop() {
  const card1 = document.getElementById('card1').value/*.toUpperCase()*/;
  const card2 = document.getElementById('card2').value/*.toUpperCase()*/;
  const numPlayers = parseInt(document.getElementById('players').value);
  const numRounds = parseInt(document.getElementById('simulationRounds').value);

  // Validate inputs
  if (!card1 || !card2) {
    alert('Please enter both hole cards');
    return;
  }

  currentHoleCards = [card1, card2];
  currentCommunityCards = [];

  await calculateProbability(currentHoleCards, currentCommunityCards, numPlayers, numRounds, 'Pre-Flop');
}

async function calculateFlop() {
  const flopCard1 = document.getElementById('flopCard1').value/*.toUpperCase()*/;
  const flopCard2 = document.getElementById('flopCard2').value/*.toUpperCase()*/;
  const flopCard3 = document.getElementById('flopCard3').value/*.toUpperCase()*/;
  const numPlayers = parseInt(document.getElementById('players').value);
  const numRounds = parseInt(document.getElementById('simulationRounds').value);

  if (!flopCard1 || !flopCard2 || !flopCard3) {
    alert('Please enter all three flop cards');
    return;
  }

  currentCommunityCards = [flopCard1, flopCard2, flopCard3];
  await calculateProbability(currentHoleCards, currentCommunityCards, numPlayers, numRounds, 'Flop');
}

async function calculateTurn() {
  const turnCard = document.getElementById('turnCard').value/*.toUpperCase()*/;
  const numPlayers = parseInt(document.getElementById('players').value);
  const numRounds = parseInt(document.getElementById('simulationRounds').value);

  if (!turnCard) {
    alert('Please enter the turn card');
    return;
  }

  currentCommunityCards.push(turnCard);
  await calculateProbability(currentHoleCards, currentCommunityCards, numPlayers, numRounds, 'Turn');
}

async function calculateRiver() {
  const riverCard = document.getElementById('riverCard').value/*.toUpperCase()*/;
  const numPlayers = parseInt(document.getElementById('players').value);
  const numRounds = parseInt(document.getElementById('simulationRounds').value);

  if (!riverCard) {
    alert('Please enter the river card');
    return;
  }

  currentCommunityCards.push(riverCard);
  await calculateProbability(currentHoleCards, currentCommunityCards, numPlayers, numRounds, 'River');
}

async function calculateProbability(holeCards, communityCards, numPlayers, numRounds, stage) {
  const calculateBtn = document.getElementById('calculateBtn');
  const resultsSection = document.getElementById('resultsSection');

  try {
    // Show loading state
    if (calculateBtn) calculateBtn.disabled = true;
    if (calculateBtn) calculateBtn.textContent = 'Calculating...';

    // Call API
    const response = await fetch(`${API_BASE_URL}/api/calculate-probability`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        holeCards,
        communityCards,
        numPlayers,
        numRounds,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Calculation failed');
    }

    const result = await response.json();

    // Display results
    displayResults(result, stage);

    // Show next street section
    showNextStreet(communityCards.length);

  } catch (error) {
    console.error('Error:', error);
    alert(`Error: ${error.message}`);
  } finally {
    if (calculateBtn) calculateBtn.disabled = false;
    if (calculateBtn) calculateBtn.textContent = 'Calculate Pre-Flop Probability';
  }
}

function displayResults(result, stage) {
  const resultsSection = document.getElementById('resultsSection');
  const winProbElem = document.getElementById('winProb');
  const tieProb = (100 - result.probability) / 2; // Rough estimate
  const lossProb = (100 - result.probability) / 2;

  if (winProbElem) {
    winProbElem.textContent = result.probability.toFixed(2) + '%';
  }

  const tieProbElem = document.getElementById('tieProb');
  if (tieProbElem) {
    tieProbElem.textContent = tieProb.toFixed(2) + '%';
  }

  const lossProbElem = document.getElementById('lossProb');
  if (lossProbElem) {
    lossProbElem.textContent = lossProb.toFixed(2) + '%';
  }

  const simCountElem = document.getElementById('simCount');
  if (simCountElem) {
    simCountElem.textContent = result.numRounds.toLocaleString();
  }

  // Add stage info
  const heading = resultsSection.querySelector('h2');
  if (heading) {
    heading.textContent = `Results - ${stage}`;
  }

  if (resultsSection) {
    resultsSection.style.display = 'block';
  }

  // Display card board
  displayCardBoard(stage);

  const resetSection = document.getElementById('resetSection');
  if (resetSection) {
    resetSection.style.display = 'block';
  }
}

function displayCardBoard(stage) {
  const boardSection = document.getElementById('cardBoardSection');
  const boardHoleCards = document.getElementById('boardHoleCards');
  const boardCommunityCards = document.getElementById('boardCommunityCards');

  if (!boardSection || !boardHoleCards || !boardCommunityCards) return;

  // Display hole cards
  boardHoleCards.innerHTML = currentHoleCards
    .map((card) => `<div class="card-badge">${card}</div>`)
    .join('');

  // Display community cards with stage labels
  let communityHtml = '';
  const stages = ['Pre-Flop', 'Flop', 'Turn', 'River'];
  
  for (let i = 0; i < currentCommunityCards.length; i++) {
    const card = currentCommunityCards[i];
    let stageLabel = '';
    
    if (i === 0) stageLabel = '(Flop)';
    else if (i === 1) stageLabel = '(Flop)';
    else if (i === 2) stageLabel = '(Flop)';
    else if (i === 3) stageLabel = '(Turn)';
    else if (i === 4) stageLabel = '(River)';

    communityHtml += `<div class="card-badge community">${card}<span class="card-stage-label">${stageLabel}</span></div>`;
  }

  if (communityHtml === '' && stage === 'Pre-Flop') {
    communityHtml = '<div style="color: #999; font-style: italic;">No community cards yet (Pre-Flop)</div>';
  }

  boardCommunityCards.innerHTML = communityHtml || '-';
  boardSection.style.display = 'block';
}

function showNextStreet(communityCardCount) {
  const flopSection = document.getElementById('flopSection');
  const turnSection = document.getElementById('turnSection');
  const riverSection = document.getElementById('riverSection');

  // Clear previous values
  if (communityCardCount === 0) {
    // Pre-flop - show flop
    if (flopSection) flopSection.style.display = 'block';
    if (turnSection) turnSection.style.display = 'none';
    if (riverSection) riverSection.style.display = 'none';
  } else if (communityCardCount === 3) {
    // Flop - show turn
    if (flopSection) flopSection.style.display = 'none';
    if (turnSection) turnSection.style.display = 'block';
    if (riverSection) riverSection.style.display = 'none';
    document.getElementById('turnCard').value = '';
  } else if (communityCardCount === 4) {
    // Turn - show river
    if (flopSection) flopSection.style.display = 'none';
    if (turnSection) turnSection.style.display = 'none';
    if (riverSection) riverSection.style.display = 'block';
    document.getElementById('riverCard').value = '';
  }
}

function resetCalculator() {
  document.getElementById('card1').value = '';
  document.getElementById('card2').value = '';
  document.getElementById('flopCard1').value = '';
  document.getElementById('flopCard2').value = '';
  document.getElementById('flopCard3').value = '';
  document.getElementById('turnCard').value = '';
  document.getElementById('riverCard').value = '';

  currentHoleCards = [];
  currentCommunityCards = [];

  const resultsSection = document.getElementById('resultsSection');
  const boardSection = document.getElementById('cardBoardSection');
  const flopSection = document.getElementById('flopSection');
  const turnSection = document.getElementById('turnSection');
  const riverSection = document.getElementById('riverSection');
  const resetSection = document.getElementById('resetSection');

  if (resultsSection) resultsSection.style.display = 'none';
  if (boardSection) boardSection.style.display = 'none';
  if (flopSection) flopSection.style.display = 'none';
  if (turnSection) turnSection.style.display = 'none';
  if (riverSection) riverSection.style.display = 'none';
  if (resetSection) resetSection.style.display = 'none';

  document.getElementById('card1').focus();
}
