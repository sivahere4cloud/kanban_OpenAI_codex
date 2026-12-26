# Kanban MVP Implementation Plan

Status: Implemented and validated

## Scope and success criteria

Build a single-board, client-rendered Next.js Kanban MVP in `frontend` with five renameable columns, draggable cards, card creation and deletion, seeded dummy data, and no persistence or user management.

The MVP is complete when:

- The app starts from `frontend` with documented commands.
- Exactly five columns are rendered and can be renamed inline.
- Cards contain only a title and details, and initial dummy cards are visible.
- Cards can be moved between columns by drag and drop.
- A card can be added to any column and deleted from the board.
- No archive, search, filtering, authentication, or persistence functionality is present.
- The UI is responsive, polished, keyboard-accessible where practical, and uses the required color palette.
- Unit tests cover board state transitions and core UI behavior.
- Playwright integration tests cover the primary user flows in a running production-like app.
- Lint, type-check, unit tests, build, and integration tests pass.

## Phase 1: Project scaffolding

- [x] Create `frontend` as a modern Next.js client-rendered TypeScript app.
- [x] Add the minimum dependencies for styling, icons, drag and drop, and testing.
- [x] Add or update scoped `.gitignore` rules for Next.js, dependencies, test artifacts, and local environment files.
- [x] Add minimal `README.md` with setup, development, validation, and production-start commands.
- [x] Establish scripts for linting, type-checking, unit tests, build, and Playwright tests.

Success criteria: a clean install can start the app, run lint/type-check, and produce a successful production build.

## Phase 2: Domain model and board state

- [x] Define simple TypeScript types for cards, columns, and board state.
- [x] Add seeded data for one board with exactly five columns and representative cards.
- [x] Implement client-side state for column renaming, card creation, card deletion, and card moves.
- [x] Keep state in memory only; do not add API routes, storage, authentication, or server persistence.

Success criteria: focused unit tests verify every state transition, including moving cards across columns and preserving card data.

## Phase 3: Kanban UI and interaction design

- [x] Build the single-board layout with a clear header and five column lanes.
- [x] Implement inline column renaming with concise affordances and accessible labels.
- [x] Implement card rendering with title, details, drag handle/interaction, and delete action.
- [x] Implement an add-card flow that targets a selected column and captures only title and details.
- [x] Add empty-column states, drag-over feedback, focus states, responsive layout, and restrained motion.
- [x] Apply the required palette: yellow accent, blue primary, purple actions, navy headings, and gray supporting text.
- [x] Keep the interface intentionally limited to the stated MVP scope.

Success criteria: the board is visually polished at desktop and narrow viewport sizes, and all core interactions are usable without console errors.

## Phase 4: Unit and integration testing

- [x] Add unit tests for initial board data and all board state operations.
- [x] Add Playwright tests for initial rendering, card creation, card deletion, column rename, and drag-and-drop movement.
- [x] Run tests against a controlled development server with deterministic test setup.
- [x] Fix defects revealed by test failures and rerun the complete validation suite.

Success criteria: all unit/component and Playwright tests pass consistently in a clean local run.

## Phase 5: Final verification and handoff

- [x] Run lint, type-check, unit tests, production build, and Playwright integration tests.
- [x] Verify the app starts and remains available for the user on the expected local port.
- [x] Review the final UI against the business requirements and remove accidental extra functionality.
- [x] Update the minimal README with the final run and test commands.

Success criteria: the MVP is running, tested, and ready to use, with a concise summary of commands and any known limitations.

## Planned technical shape

- `frontend/app/`: Next.js app entry point, page, global styles, and client board UI.
- `frontend/components/`: small presentational and interaction components only where they improve clarity.
- `frontend/lib/`: seed data and pure board-state helpers.
- `frontend/tests/`: unit/component tests.
- `frontend/e2e/`: Playwright integration tests.

The implementation will prefer simple local React state and pure functions over a state-management framework. Drag and drop will use a maintained, accessible library compatible with the current Next.js/React versions.
