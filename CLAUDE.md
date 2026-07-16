# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Factory Inventory Management System Demo with GitHub integration - Full-stack application with Vue 3 frontend, Python FastAPI backend, and in-memory mock data (no database).

> ⚠️ **This repository and any fork you create are PUBLIC.** Do not commit credentials, internal hostnames, or private registry URLs. `client/.npmrc` pins the public npm registry and `client/package-lock.json` is gitignored to prevent locally-configured registries from leaking into commits — leave both in place.

## Critical Tool Usage Rules

### Subagents
Use the Task tool with these specialized subagents for appropriate tasks:

- **vue-expert**: Use for Vue 3 frontend features, UI components, styling, and client-side functionality
  - Examples: Creating components, fixing reactivity issues, performance optimization, complex state management
  - **MANDATORY RULE: ANY time you need to create or significantly modify a .vue file, you MUST delegate to vue-expert**
- **code-reviewer**: Use after writing significant code to review quality and best practices
- **Explore**: Use for understanding codebase structure, searching for patterns, or answering questions about how components work
- **general-purpose**: Use for complex multi-step tasks or when other agents don't fit

### Skills
- **backend-api-test** skill: Use when writing or modifying tests in `tests/backend` directory with pytest and FastAPI TestClient

### MCP Tools
- **ALWAYS use GitHub MCP tools** (`mcp__github__*`) for ALL GitHub operations
  - Exception: Local branches only - use `git checkout -b` instead of `mcp__github__create_branch`
- **ALWAYS use Playwright MCP tools** (`mcp__playwright__*`) for browser testing
  - Test against: `http://localhost:3000` (frontend), `http://localhost:8001` (API)

## Stack
- **Frontend**: Vue 3 + Composition API + Vite (port 3000)
- **Backend**: Python FastAPI (port 8001)
- **Data**: JSON files in `server/data/` loaded via `server/mock_data.py`

## Commands

```bash
# Start both servers (one command)
./scripts/start.sh
./scripts/stop.sh

# Backend only
cd server && uv run python main.py

# Frontend only
cd client && npm install && npm run dev

# Run all backend tests
cd tests && uv run pytest -v

# Run a single test file
cd tests && uv run pytest backend/test_inventory.py -v

# Run a single test
cd tests && uv run pytest backend/test_inventory.py::TestInventoryEndpoints::test_get_all_inventory -v

# Run with coverage
cd tests && uv run pytest --cov=../server --cov-report=html
```

## Architecture

**Data Flow**: Vue filters → `useFilters.js` composable → `api.js` (builds query params) → FastAPI → `apply_filters()` (in-memory) → Pydantic validation → computed properties in Vue

**Filter System**: 4 filters (Time Period, Warehouse, Category, Order Status) are global singleton state in `useFilters.js`. All views watch this composable and re-fetch on change. Inventory endpoints do not support `month` filtering (no time dimension on inventory data).

**Month param format**: accepts `YYYY-MM` or quarter strings like `Q1-2025`, `Q2-2025`.

**Composables** (shared state, not component-scoped):
- `useFilters.js` — global filter state (period, warehouse, category, status)
- `useAuth.js` — mock user/auth state and tasks
- `useI18n.js` — locale switching (en/ja) with currency mapping (USD/JPY); persists to localStorage

**Routing** (`client/src/main.js`): Dashboard `/`, Inventory `/inventory`, Orders `/orders`, Demand `/demand`, Spending `/spending`, Reports `/reports`. Backlog is rendered as a modal/overlay, not a route.

## API Endpoints
- `GET /api/inventory` — Filters: `warehouse`, `category`
- `GET /api/orders` — Filters: `warehouse`, `category`, `status`, `month`
- `GET /api/dashboard/summary` — All filters
- `GET /api/demand`, `/api/backlog` — No filters
- `GET /api/spending/summary|monthly|categories|transactions` — No filters
- `GET /api/reports/quarterly|monthly-trends` — No filters

`BacklogItem` includes a computed `has_purchase_order` boolean derived from `purchase_orders.json` at load time.

## Common Issues
1. Use unique keys in v-for (not `index`) — use `sku`, `month`, `id`, etc.
2. Validate dates before `.getMonth()` calls
3. Update Pydantic models in `server/main.py` when changing JSON data structure
4. Inventory filters don't support `month` — don't add it
5. Revenue goals: $800K/month single warehouse, $9.6M YTD all months

## File Locations
- Views: `client/src/views/*.vue`
- Components: `client/src/components/*.vue`
- Composables: `client/src/composables/` (useFilters, useAuth, useI18n)
- Locales: `client/src/locales/en.js`, `ja.js`
- API Client: `client/src/api.js`
- Backend: `server/main.py`, `server/mock_data.py`
- Data: `server/data/*.json`
- Tests: `tests/backend/`
- Styles: `client/src/App.vue`

## Design System
- Colors: Slate/gray (#0f172a, #64748b, #e2e8f0)
- Status: green/blue/yellow/red
- Charts: Custom SVG, CSS Grid for layouts
- No emojis in UI

## Code Style
- Always document non-obvious logic changes with comments
