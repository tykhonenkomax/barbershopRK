# Top Barber Price Increase Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Correct the earlier local change by restoring `Старший`, applying the requested Max increases in `Топ`, and honoring the later `Батько та два сини — 1550` override.

**Architecture:** Keep the existing static tab data and rendering. Replace the focused regression test so it verifies both the corrected Max price list and the restored non-target senior price list, then make the smallest data-only production change.

**Tech Stack:** React 18, Create React App 5, Jest, React Testing Library

## Global Constraints

- Apply the screenshot prices plus 50 UAH to `Топ / Max`, except `Батько та два сини`, which the user explicitly set to 1550 UAH.
- Add `Стрижка кучерявого волосся` as the tenth `Топ` service with a price of 800 UAH.
- Restore `Старший` to its original published values.
- Leave `Барбер`, booking data, layout, styling, dependencies, and deployment unchanged.
- Create local commits only; do not push, deploy, or update `gh-pages`.

---

### Task 1: Correct And Verify Max Prices

**Files:**
- Modify: `src/components/Tabs/Tabs.test.jsx`
- Modify: `src/components/Tabs/Tabs.jsx:73-200`
- Rename: `docs/superpowers/specs/2026-11-28-senior-barber-price-increase-design.md` to `docs/superpowers/specs/2026-11-28-top-barber-price-increase-design.md`
- Rename: `docs/superpowers/plans/2026-11-28-senior-barber-price-increase.md` to `docs/superpowers/plans/2026-11-28-top-barber-price-increase.md`

**Interfaces:**
- Consumes: the existing default `Tabs` component and its `Топ` and `Старший` labels.
- Produces: the same default component with corrected static data; no new production exports.

- [ ] **Step 1: Replace the regression test before production changes**

Update `src/components/Tabs/Tabs.test.jsx` so it clicks `Топ` and checks the complete ordered list below, then clicks `Старший` and checks its restored list:

```jsx
import { fireEvent, render, screen, within } from '@testing-library/react';
import Tabs from './Tabs';

const getActiveRows = (container) => {
    const activeTab = container.querySelector('.tabs__content-item.tab-active');
    expect(activeTab).not.toBeNull();

    return within(activeTab).getAllByRole('listitem').map((row) => ({
        title: row.querySelector('.tabs__info-title').textContent,
        price: row.querySelector('.tabs__info-price').textContent
    }));
};

test('shows the increased Max prices in the top-barber tab', () => {
    const { container } = render(<Tabs />);
    fireEvent.click(screen.getByText('Топ'));

    expect(getActiveRows(container)).toEqual([
        { title: 'Стрижка', price: '800' },
        { title: 'Стрижка машинкою', price: '700' },
        { title: 'Подовжена стрижка', price: '800' },
        { title: 'Стрижка+моделювання бороди', price: '1000' },
        { title: 'Моделювання бороди', price: '450' },
        { title: 'Батько та син', price: '1050' },
        { title: 'Батько та два сини', price: '1550' },
        { title: 'Дитяча стрижка (до 12 років)', price: '700' },
        { title: 'Стрижка наголо + моделювання бороди', price: '800' },
        { title: 'Стрижка кучерявого волосся', price: '800' }
    ]);
});

test('keeps the senior-barber prices at their published values', () => {
    const { container } = render(<Tabs />);
    fireEvent.click(screen.getByText('Старший'));

    expect(getActiveRows(container)).toEqual([
        { title: 'Стрижка', price: '700' },
        { title: 'Стрижка машинкою', price: '600' },
        { title: 'Подовжена стрижка', price: '700' },
        { title: 'Стрижка+моделювання бороди', price: '850' },
        { title: 'Моделювання бороди', price: '400' },
        { title: 'Батько та син', price: '950' },
        { title: 'Батько та два сини', price: '1150' },
        { title: 'Дитяча стрижка (до 12 років)', price: '650' },
        { title: 'Стрижка наголо + моделювання бороди', price: '750' }
    ]);
});
```

- [ ] **Step 2: Run the focused test and verify RED**

Run `CI=true npm test -- --watchAll=false src/components/Tabs/Tabs.test.jsx`.

Expected: FAIL because the current `Топ` prices are not increased, the curly-hair service is absent, and `Старший` still contains the earlier local changes.

- [ ] **Step 3: Apply the minimal production data correction**

Update only the `id: 3` and `id: 2` `price` strings in `src/components/Tabs/Tabs.jsx`, plus append the missing curly-hair service to `id: 3`, to satisfy the two test expectations verbatim.

- [ ] **Step 4: Verify GREEN and the production build**

Run:

```bash
CI=true npm test -- --watchAll=false src/components/Tabs/Tabs.test.jsx
CI=true npm test -- --watchAll=false
npm run build
git diff --check
```

Expected: two tests pass, the production build succeeds, and the diff check prints no errors.

- [ ] **Step 5: Review and create one local corrective commit**

Confirm the diff contains only the corrected docs, test, and tab data. After the commit-message confirmation gate, commit locally. Do not push or deploy.
