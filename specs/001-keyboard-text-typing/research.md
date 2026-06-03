# Phase 0 Research: On-Screen Keyboard Text Typing

All Technical Context items were resolvable from the spec and constitution; there were no open
`NEEDS CLARIFICATION` markers. This document records the key decisions.

## Decision: Frontend framework — React 18 + Vite

- **Decision**: Build the UI as a React 18 single-page app, bundled with Vite.
- **Rationale**: Constitution Principle V mandates React for the frontend. Vite gives fast dev
  feedback and a simple production build that is trivial to containerize.
- **Alternatives considered**: Create React App (deprecated/slower), Next.js (SSR unnecessary for
  a single local view).

## Decision: Typing logic as pure functions in `frontend/src/lib`

- **Decision**: Implement `keyMap`, `layout`, and `typingEngine` as framework-free pure modules;
  React components only render their output and drive timing.
- **Rationale**: Principle II requires 100% Jest coverage. Pure functions (text → ordered
  key-press events) are deterministic and exhaustively unit-testable without DOM or timers.
- **Alternatives considered**: Embedding logic inside components — rejected because it entangles
  timing/DOM with logic and makes 100% coverage brittle.

## Decision: Data-driven keyboard layout

- **Decision**: Represent the layout as plain data (rows of key descriptors) consumed by the
  renderer and the key map.
- **Rationale**: Principle V requires layouts to be data-driven so new layouts can be added
  without touching unrelated features — even though v1 ships only one QWERTY layout.
- **Alternatives considered**: Hard-coded JSX keyboard — rejected; not extensible and duplicates
  the character→key knowledge.

## Decision: Playback timing via requestAnimationFrame-friendly scheduler

- **Decision**: Drive per-character highlighting with a small scheduler (default ~200ms/char,
  configurable) that yields between steps so long text never blocks the UI thread.
- **Rationale**: Satisfies SC-003 (perceivable discrete steps) and the responsiveness constraint
  for long text.
- **Alternatives considered**: A tight synchronous loop — rejected; would freeze the UI and make
  steps imperceptible.

## Decision: Unmapped-character handling

- **Decision**: The engine emits a `skip` event (not a key-press) for characters with no mapped
  key; the UI surfaces which characters were skipped (FR-006).
- **Rationale**: Keeps playback uninterrupted (SC-005) while remaining transparent to the user.
- **Alternatives considered**: Silently dropping characters — rejected; the spec requires the
  skip to be signaled.

## Decision: Backend — minimal Spring Boot (Java 21) health service

- **Decision**: Provide a minimal Spring Boot app exposing a health endpoint, containerized, but
  with no v1 feature logic.
- **Rationale**: Honors the Principle V Java-backend mandate and prepares for future
  backend-dependent features (OCR) without over-building now.
- **Alternatives considered**: No backend — rejected as a constitution violation; full backend
  feature work — rejected as unjustified complexity for a client-side feature.

## Decision: Testing toolchain

- **Decision**: Jest + React Testing Library (unit, 100% threshold), @cucumber/cucumber for
  Gherkin behavior specs, Playwright for e2e across Chromium/Firefox/WebKit.
- **Rationale**: Directly satisfies Principles I, II, and III.
- **Alternatives considered**: Vitest (viable but Jest is explicitly named in the constitution).

## Decision: Containerization

- **Decision**: Separate Dockerfiles for `frontend/` and `backend/`, orchestrated by a root
  `docker-compose.yml`.
- **Rationale**: Principle IV requires reproducible Docker-based run/test for all services.
- **Alternatives considered**: Single combined image — rejected; muddles two runtimes (Node build
  + JVM) and complicates independent testing.
