# Senior Barber Price Increase

## Context

The local `ALL/barbershopRK` checkout contains an outdated price list. The current published prices come from the `client-branch` branch of `tykhonenkomax/barbershopRK` and are reproduced in the `gh-pages` build.

## Scope

Increase every displayed price in the `Старший` tab by 50 UAH. Leave the `Барбер` and `Топ` tabs, booking prices, service names, layout, and styling unchanged.

| Service | Current | New |
| --- | ---: | ---: |
| Стрижка | 700 | 750 |
| Стрижка машинкою | 600 | 650 |
| Подовжена стрижка | 700 | 750 |
| Стрижка+моделювання бороди | 850 | 900 |
| Моделювання бороди | 400 | 450 |
| Батько та син | 950 | 1000 |
| Батько та два сини | 1150 | 1200 |
| Дитяча стрижка (до 12 років) | 650 | 700 |
| Стрижка наголо + моделювання бороди | 750 | 800 |

## Implementation

Update only the `id: 2` price data in `src/components/Tabs/Tabs.jsx`. Keep the existing string representation and component structure.

## Verification

- Build the React client successfully.
- Confirm the `Старший` tab contains the nine new values in the expected service order.
- Confirm the `Барбер`, `Топ`, and booking price data remain unchanged.
- Review the Git diff to ensure no generated build output or unrelated files are included.

## Delivery

Create local commits only. Do not push, deploy, or update the `gh-pages` branch.
