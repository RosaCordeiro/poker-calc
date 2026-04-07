# Poker Probability Calculator

A Texas Hold'em poker probability calculator that uses Monte Carlo simulation to calculate your win chances as community cards are revealed. Perfect for streaming poker games and analyzing positions.

## Features

- 🎰 Monte Carlo simulation engine
- 🃏 Accurate Texas Hold'em hand evaluation
- 📊 Real-time probability updates (pre-flop, flop, turn, river)
- 🎮 Simple HTML/CSS interface for streaming
- ⚡ <1 second calculation time
- 🧪 Fully tested poker engine

## Quick Start

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone repository (when ready)
git clone https://github.com/username/poker-calc.git
cd poker-calc

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### Running the Server

```bash
# Development mode
npm run dev

# Production mode
npm run build
npm start
```

Server will run on `http://localhost:3000`

### Running Tests

```bash
# Run all tests
npm test

# Watch mode
npm test -- --watch

# With coverage
npm test -- --coverage
```

## Project Structure

```
poker-calc/
├── src/
│   ├── engine/              # Core poker engine
│   │   ├── card.ts          # Card definitions
│   │   ├── deck.ts          # Deck management
│   │   ├── hand.ts          # Hand evaluation
│   │   ├── evaluator.ts     # Winner determination
│   │   └── simulator.ts     # Monte Carlo simulation
│   ├── api/
│   │   ├── routes.ts        # Express routes
│   │   └── middleware.ts    # Request validation
│   ├── utils/
│   │   └── validators.ts    # Input validation
│   └── index.ts             # Server entry point
├── tests/
│   ├── engine/
│   │   ├── hand.test.ts
│   │   ├── evaluator.test.ts
│   │   └── simulator.test.ts
│   └── api/
│       └── routes.test.ts
├── public/
│   ├── index.html           # Main interface
│   ├── style.css            # Styling
│   └── script.js            # Frontend logic
└── package.json
```

## API Endpoints

See [API documentation](docs/API.md) for complete endpoint details.

## Development

### Technology Stack

- **Language**: TypeScript
- **Runtime**: Node.js
- **Framework**: Express.js
- **Testing**: Jest
- **Linting**: ESLint
- **Formatting**: Prettier

### Development Workflow

1. Create feature branch
2. Write tests first (TDD)
3. Implement features
4. Run tests and linting
5. Commit with clear messages
6. Create PR for review

## License

MIT

---

**Ready to calculate your poker odds!** 🎰
