# FioletowaKlawiatura — Frontend

React 18 on-screen keyboard that visually types user-supplied text by highlighting each key.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Tests

```bash
# Unit tests (100% coverage required)
npm test
npm run test:coverage

# Gherkin / Cucumber behavior specs
npm run test:bdd

# Playwright end-to-end
npm run test:e2e
```

## Docker

From the repository root:

```bash
docker compose up --build
```

Frontend: http://localhost:5173  
Backend health: http://localhost:8080/health
