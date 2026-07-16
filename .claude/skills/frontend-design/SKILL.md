---
name: frontend-design
description: Use when redesigning this app's Vue 3 UI into a modern SaaS-style interface — replacing a top nav bar with a left sidebar, restyling views into card-based layouts, or applying a consistent spacing/color/shadow design system for a more polished, professional look.
---

# Frontend Design: SaaS Sidebar Redesign

## Overview

A top-nav Vue 3 app becomes a modern SaaS product via two things: (1) a shared design-token system (spacing/radius/shadow/color, all CSS custom properties in one `:root` block) applied consistently, and (2) a left sidebar replacing the top nav. All `.vue` work still goes through `vue-expert` per this repo's CLAUDE.md — but delegation does not mean trust-and-move-on. You (the orchestrator) verify every diff yourself.

## Process

1. **Read conventions first.** Root/client/server `CLAUDE.md` already define the color palette and the mandatory vue-expert delegation rule — don't invent a new palette, reuse what's there.
2. **Check for `AskUserQuestion` before assuming you can use it.** `ToolSearch` for it once. If it's unavailable (common in delegated/subagent sessions with no interactive channel), say so explicitly in your final report — don't silently skip the clarification step as if it didn't apply.
3. **Find dormant signals before guessing scope.** Unused i18n keys, empty components, TODO-shaped gaps — these tell you what a "representative view" restyle should actually add, instead of picking arbitrarily.
4. **Scope small.** A coherent nav shell + 1-2 representative views is a complete pass. Document how the pattern extends to the rest rather than mechanically touching every file.
5. **Delegate `.vue` work to vue-expert, then independently verify:**
   - REQUIRED: read every diff yourself. A subagent's summary is a claim, not a fact.
   - REQUIRED: grep every `var(--name)` introduced against the actual `:root` token block. Undefined tokens silently zero out spacing/color — parallel agents *will* invent plausible-looking names (`--space-7`, `--space-9`) for values that already have a real token (2rem, 3rem). Fix before calling it done.
   - REQUIRED: spot-check any new computed/derived number against the real data model, not just "does it render." A wrong field reference (e.g. counting sub-locations instead of macro-warehouses) produces a number that looks fine and is wrong.
   - REQUIRED: before treating a running dev server as verification, confirm it's serving *your* worktree (check the process's cwd/binary path). A listening port on the expected number is not proof — a different checkout can already be bound to it.
6. **Flag scope gaps, don't ship them silently.** If you notice a related but out-of-scope issue (e.g. a filter bar overflowing on mobile), say so explicitly rather than letting a "modern, polished" claim imply it was fixed.
7. **Don't misattribute pre-existing bugs.** Diff-check a console warning against `git diff` before claiming or disclaiming responsibility for it.

## Design Tokens

Define once in the root layout's `:root` block; every other file consumes, never redefines.

| Spacing | Value | | Radius | Value | | Shadow | Use |
|---|---|---|---|---|---|---|---|
| `--space-1` | 0.25rem | | `--radius-sm` | 6px | | `--shadow-sm` | card rest state |
| `--space-2` | 0.5rem | | `--radius-md` | 10px | | `--shadow-md` | card hover state |
| `--space-3` | 0.75rem | | `--radius-lg` | 12px | | `--shadow-lg` | mobile drawer, dropdowns |
| `--space-4` | 1rem | | `--radius-xl` | 16px | | | |
| `--space-5` | 1.25rem | | `--radius-full` | pill/avatar | | | |
| `--space-6` | 1.5rem | | | | | | |
| `--space-8` | 2rem | | | | | | |
| `--space-10` | 2.5rem | | | | | | |
| `--space-12` | 3rem | | | | | | |

Color: reuse the project's existing slate/gray + status palette (text primary/secondary, border, accent, success/warning/danger/info) as named tokens — don't introduce new hues.

## Sidebar Spec

- **Width:** 260px expanded / 72px collapsed (icon rail).
- **Breakpoint:** one, at 768px. Above it: docked + sticky, user toggles rail vs. full width. Below it: off-canvas drawer (`translateX`), backdrop, closes on nav-link click. Don't build a three-tier breakpoint scheme — it adds interaction states nobody asked for.
- **State:** collapse preference is a module-level singleton composable (mirror `useI18n.js`: a shared `ref` + `localStorage`, not component-local state). Mobile-open state is the same shape but *not* persisted.
- **CSS-driven collapse**, not `v-if`, for label/icon visibility — a `v-if` approach lets a persisted desktop "collapsed" state leak into the mobile drawer, which should always render full-width regardless of desktop preference.
- **Icons:** hand-rolled inline SVG (24×24, `stroke-width: 1.75`, round caps), matching whatever convention already exists in the codebase's other icon-bearing components. Don't add an icon library dependency for this.
- **Anything relocated into the sidebar footer** (profile menu, language switcher) needs its dropdown anchor flipped to open upward — it's now near the bottom of the viewport.

## Card Pattern

```css
.card {
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
}
.card:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--color-border-strong);
}
```

## Common Mistakes

| Mistake | Fix |
|---|---|
| Inventing a CSS var name (`--space-7`) instead of checking the real scale | Cross-check the full token table before introducing any `var(--...)` — especially for round values (2rem, 3rem) that already have a token |
| Assuming `AskUserQuestion` is available | `ToolSearch` for it first; if absent, state that explicitly rather than silently proceeding |
| Trusting a delegated agent's summary as fact | Read the actual diff yourself before reporting completion |
| "curl returns 200" = "my changes are live" | Confirm the server process's cwd matches your worktree before using it as verification |
| Picking an arbitrary view/feature to restyle | Search for unused i18n keys / empty components first — they're often a spec in disguise |
| Silently shipping a known out-of-scope gap | Name it explicitly in the report |
