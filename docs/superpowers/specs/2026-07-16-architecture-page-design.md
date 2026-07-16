# Architecture Page Design Spec
**Date:** 2026-07-16
**Topic:** D3.js interactive architecture visualization

## Goal

Create a single self-contained HTML file (`docs/architecture.html`) that visually documents the system architecture, data flow, and tech stack of the Factory Inventory Management System using D3.js force-directed and DAG layouts.

## Output

- **File:** `docs/architecture.html`
- **Opens via:** `open docs/architecture.html` (file:// URL, no server needed)
- **Dependencies:** D3.js v7 via CDN (requires internet on first open)

## Three Panels (stacked vertically)

### Panel 1 — System Architecture (D3 force-directed graph)
- **Nodes** grouped and color-coded by layer:
  - **Browser/Entry** (blue): Browser
  - **Frontend Routing** (indigo): Vue Router, main.js
  - **Views** (violet): Dashboard, Inventory, Orders, Demand, Spending, Reports, Backlog
  - **Components** (purple): FilterBar, LanguageSwitcher, ProfileMenu, Modals (grouped)
  - **Composables** (teal): useFilters, useAuth, useI18n
  - **API Client** (cyan): api.js (Axios)
  - **Backend** (orange): FastAPI, Pydantic, Uvicorn
  - **Endpoints** (amber): /api/inventory, /api/orders, /api/dashboard/summary, /api/demand, /api/backlog, /api/spending/*, /api/reports/*
  - **Data** (green): mock_data.py, inventory.json, orders.json, demand_forecasts.json, backlog_items.json, spending.json, transactions.json, purchase_orders.json
- **Edges** labeled with relationship type: "renders", "HTTP GET", "reactive state", "loads", "validates"
- **Behavior:** Draggable nodes, hover tooltip showing node description, charge/link forces tuned to keep layers visually separated

### Panel 2 — Filter Data Flow (D3 DAG, top-to-bottom)
- Strict top-to-bottom directed graph tracing one complete filter change cycle:
  - FilterBar component → useFilters composable → View (watches filters) → api.js (buildParams) → FastAPI endpoint → apply_filters() / filter_by_month() → JSON data → Pydantic model → HTTP response → Vue reactive update → DOM re-render
- Fixed layout (not force-directed) — nodes pinned at explicit y-positions to enforce top-down reading order
- Edge labels show data shape at each step (e.g. "{ warehouse, category, month }", "URLSearchParams", "List[Order]")

### Panel 3 — Tech Stack (D3 bubble chart)
- Bubbles sized by relative role/scope in the system:
  - Large: Vue 3, FastAPI, D3.js
  - Medium: Vite, Axios, Pydantic, pytest
  - Small: Uvicorn, uv, Vue Router
- Each bubble: name label, version badge, category color (Frontend/Backend/Tooling/Testing)
- Hover tooltip: what it does in one sentence

## Visual Design

- **Background:** `#0f172a` (dark slate — matches app design system)
- **Node colors:** layer-coded (see above)
- **Text:** white labels, `Inter` font stack
- **Edges:** `#334155` (slate-700), 1px, with arrowhead markers
- **Section headers:** uppercase, letter-spaced, `#94a3b8` (slate-400)
- **Panel separation:** `#1e293b` (slate-800) section background

## Constraints

- Single HTML file, no build step
- All D3 logic inline in `<script>` tags
- Tooltip and drag behavior must work via `file://` (no fetch(), no module imports that require CORS)
- No emoji in UI

## Out of Scope

- Server hosting
- Auto-refresh when code changes
- Editing/annotating nodes interactively
- Mobile responsiveness (desktop-only target)
