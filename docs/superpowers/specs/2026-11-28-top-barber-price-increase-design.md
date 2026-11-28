# Top Barber Price Increase

## Context

The Max price list supplied by the user matches the site's `Топ` tab, not the `Старший` tab. The earlier local implementation targeted `Старший` and must be corrected.

## Scope

Restore the `Старший` tab to its original published values. Increase the Max services shown in the supplied price list by 50 UAH in the `Топ` tab, except for the later explicit `Батько та два сини — 1550` override, and add the missing curly-hair service.

| Service | Screenshot | New |
| --- | ---: | ---: |
| Стрижка | 750 | 800 |
| Стрижка машинкою | 650 | 700 |
| Подовжена стрижка | 750 | 800 |
| Моделювання бороди | 400 | 450 |
| Стрижка+моделювання бороди | 950 | 1000 |
| Батько та син | 1000 | 1050 |
| Батько та два сини | 1400 | 1550 |
| Дитяча стрижка (до 12 років) | 650 | 700 |
| Стрижка наголо + моделювання бороди | 750 | 800 |
| Стрижка кучерявого волосся | 750 | 800 |

## Implementation

Update the `id: 3` price data in `src/components/Tabs/Tabs.jsx`, preserving the site's existing service order and appending `Стрижка кучерявого волосся` as the tenth service. Restore the `id: 2` price strings to `700`, `600`, `700`, `850`, `400`, `950`, `1150`, `650`, and `750`.

## Verification

- Prove the corrected test fails before changing production data.
- Confirm the `Топ` tab contains the ten expected service/price pairs.
- Confirm the `Старший` tab contains its nine original published service/price pairs.
- Build the React client successfully.
- Review the Git diff to ensure booking data, the `Барбер` tab, layout, styling, dependencies, and generated output are unchanged.

## Delivery

Create a local corrective commit only. Do not push, deploy, or update the `gh-pages` branch.
