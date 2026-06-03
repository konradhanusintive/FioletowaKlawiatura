# Quickstart: On-Screen Keyboard Text Typing

This feature is part of FioletowaKlawiatura. Everything runs in Docker (Principle IV).

## Prerequisites

- Docker and Docker Compose installed.
- (For local, non-container dev) Node.js 20+ and JDK 21.

## Run with Docker (recommended)

```bash
docker compose up --build
```

- Frontend (React app) is served at `http://localhost:5173`.
- Backend (Spring Boot health endpoint) is available at `http://localhost:8080/health`.

## Try the feature

1. Open `http://localhost:5173`.
2. Confirm the full keyboard is rendered with no keys highlighted (US2).
3. Enter text (e.g. `hello world`) in the input field.
4. Start playback and watch each key highlight in order while the output builds up (US1).
5. Try input with an unmapped character (e.g. `caf€`) and confirm it is skipped and flagged.

## Tests

All commands run from `frontend/` unless noted.

```bash
# Unit tests with 100% coverage gate (Principle II)
npm test -- --coverage

# Behavior specs (Gherkin / Cucumber — Principle I)
npm run test:bdd

# End-to-end tests (Playwright — Principle III)
npm run test:e2e
```

Backend (from `backend/`):

```bash
./mvnw test
```

## Quality gates (from the constitution)

A change is mergeable only when: Gherkin scenarios exist for the behavior, Jest coverage is
100%, the relevant Playwright tests pass, and everything runs successfully inside Docker.
