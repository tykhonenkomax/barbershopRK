# Senior Barber Price Increase Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Increase all nine displayed prices in the `Старший` tab by 50 UAH.

**Architecture:** Keep the existing static tab data and React rendering unchanged. Add one focused rendering test for the senior-barber service/price pairs, then update only the `id: 2` data in `Tabs.jsx`.

**Tech Stack:** React 18, Create React App 5, Jest, React Testing Library

## Global Constraints

- Change only the displayed prices in the `Старший` tab.
- Leave the `Барбер` and `Топ` tabs unchanged.
- Leave booking prices, service names, layout, and styling unchanged.
- Create local commits only; do not push, deploy, or update `gh-pages`.
- Do not add or update dependencies.

## File Structure

- `src/components/Tabs/Tabs.jsx`: owns the three displayed price lists; modify only the nine `id: 2` price strings.
- `src/components/Tabs/Tabs.test.jsx`: renders the tabs and verifies the complete ordered senior-barber price list.
- `docs/superpowers/plans/2026-11-28-senior-barber-price-increase.md`: records this implementation plan.

---

### Task 1: Update And Verify Senior-Barber Prices

**Files:**
- Create: `src/components/Tabs/Tabs.test.jsx`
- Modify: `src/components/Tabs/Tabs.jsx:117-155`
- Create: `docs/superpowers/plans/2026-11-28-senior-barber-price-increase.md`

**Interfaces:**
- Consumes: the existing default `Tabs` React component and its `Старший` tab label.
- Produces: the same default `Tabs` component with updated `id: 2` price strings; no new production exports.

- [ ] **Step 1: Write the failing rendering test**

Create `src/components/Tabs/Tabs.test.jsx`:

```jsx
import { fireEvent, render, screen, within } from '@testing-library/react';
import Tabs from './Tabs';

test('shows the increased senior-barber prices', () => {
    const { container } = render(<Tabs />);

    fireEvent.click(screen.getByText('Старший'));

    const activeTab = container.querySelector('.tabs__content-item.tab-active');
    expect(activeTab).not.toBeNull();

    const rows = within(activeTab).getAllByRole('listitem').map((row) => ({
        title: row.querySelector('.tabs__info-title').textContent,
        price: row.querySelector('.tabs__info-price').textContent
    }));

    expect(rows).toEqual([
        { title: 'Стрижка', price: '750' },
        { title: 'Стрижка машинкою', price: '650' },
        { title: 'Подовжена стрижка', price: '750' },
        { title: 'Стрижка+моделювання бороди', price: '900' },
        { title: 'Моделювання бороди', price: '450' },
        { title: 'Батько та син', price: '1000' },
        { title: 'Батько та два сини', price: '1200' },
        { title: 'Дитяча стрижка (до 12 років)', price: '700' },
        { title: 'Стрижка наголо + моделювання бороди', price: '800' }
    ]);
});
```

- [ ] **Step 2: Run the test and verify the old prices fail**

Run:

```bash
CI=true npm test -- --watchAll=false src/components/Tabs/Tabs.test.jsx
```

Expected: FAIL because the rendered `Старший` prices still include `700`, `600`, `850`, `400`, `950`, `1150`, `650`, and `750`.

- [ ] **Step 3: Apply the nine price increases**

Replace only the `contentData` for the object with `id: 2` in `src/components/Tabs/Tabs.jsx`:

```jsx
contentData: [
    {
        title: "Стрижка",
        price: "750"
    },
    {
        title: "Стрижка машинкою",
        price: "650"
    },
    {
        title: "Подовжена стрижка",
        price: "750"
    },
    {
        title: "Стрижка+моделювання бороди",
        price: "900"
    },
    {
        title: "Моделювання бороди",
        price: "450"
    },
    {
        title: "Батько та син",
        price: "1000"
    },
    {
        title: "Батько та два сини",
        price: "1200"
    },
    {
        title: "Дитяча стрижка (до 12 років)",
        price: "700"
    },
    {
        title: "Стрижка наголо + моделювання бороди",
        price: "800"
    }
]
```

- [ ] **Step 4: Run the focused test and verify it passes**

Run:

```bash
CI=true npm test -- --watchAll=false src/components/Tabs/Tabs.test.jsx
```

Expected: PASS with one passing test.

- [ ] **Step 5: Run full verification**

Run:

```bash
CI=true npm test -- --watchAll=false
npm run build
git diff --check
```

Expected: all tests pass, the production build completes, and the diff check prints no errors.

- [ ] **Step 6: Review and create the local implementation commit**

Confirm `git diff` contains only the plan, the focused test, and the nine intended price changes. After the commit-message confirmation gate, stage those files and commit locally:

```bash
git add docs/superpowers/plans/2026-11-28-senior-barber-price-increase.md src/components/Tabs/Tabs.jsx src/components/Tabs/Tabs.test.jsx
git commit -m "fix: increase senior barber prices"
```

Do not push or run `npm run deploy`.
