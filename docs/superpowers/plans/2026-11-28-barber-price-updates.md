# Barber Price Updates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the supplied prices to `Старший` and increase the requested `Барбер` prices without changing `Моделювання бороди` or `Топ / Max`.

**Architecture:** Retain the existing static tab model and rendering. Change the Senior and Barber regression expectations first, verify RED, then make data-only updates to the `id: 2` and `id: 1` price strings.

**Tech Stack:** React 18, Create React App 5, Jest, React Testing Library

## Global Constraints

- Set the nine `Старший` prices to `750`, `650`, `750`, `900`, `400`, `1050`, `1500`, `650`, and `750` in existing service order.
- Set the `Барбер` prices to `450`, `400`, `-\-`, `550`, `250`, `-\-`, `-\-`, `400`, and `500` in existing service order.
- Leave service names and order unchanged.
- Leave `Топ / Max`, booking data, layout, styling, dependencies, and deployment unchanged.
- Create a local commit only; do not push, deploy, or update `gh-pages`.

---

### Task 1: Update And Verify Senior And Barber Prices

**Files:**
- Modify: `src/components/Tabs/Tabs.test.jsx`
- Modify: `src/components/Tabs/Tabs.jsx:123-207`
- Create: `docs/superpowers/specs/2026-11-28-barber-price-updates-design.md`
- Create: `docs/superpowers/plans/2026-11-28-barber-price-updates.md`

**Interfaces:**
- Consumes: the existing default `Tabs` component and `Старший` and `Барбер` tab labels.
- Produces: the same component with updated Senior and Barber price strings; no new production exports.

- [ ] **Step 1: Update regression expectations before production code**

Rename the existing Senior test to `shows the supplied senior-barber prices` and set its expected prices, in existing row order, to `750`, `650`, `750`, `900`, `400`, `1050`, `1500`, `650`, and `750`.

Add a test named `shows the supplied barber prices`. Click `Барбер` and assert the complete ordered rows with prices `450`, `400`, `-\-`, `550`, `250`, `-\-`, `-\-`, `400`, and `500`. Do not change the Top test.

- [ ] **Step 2: Verify RED**

Run `CI=true npm test -- --watchAll=false src/components/Tabs/Tabs.test.jsx`.

Expected: the Senior and Barber tests fail on their prior production values, while the Top test remains green.

- [ ] **Step 3: Apply the minimal production changes**

Update only the changed `price` strings in the objects with `id: 2` and `id: 1`. Preserve `Моделювання бороди — 250` and all three unavailable `-\-` strings in `Барбер`.

- [ ] **Step 4: Verify GREEN and build**

Run:

```bash
CI=true npm test -- --watchAll=false src/components/Tabs/Tabs.test.jsx
CI=true npm test -- --watchAll=false
npm run build
git diff --check
```

Expected: all three tests pass, the production build succeeds, and the diff check prints no errors.

- [ ] **Step 5: Review and commit locally**

Confirm the diff contains only the new design/plan docs, the Senior and Barber test expectations, and the intended price strings. After the commit-message confirmation gate, create one local commit. Do not push or deploy.
