# Barber Price Updates

## Scope

Update the `Старший` tab to the prices supplied in the handwritten right-hand column. Use 750 UAH for the omitted `Подовжена стрижка`, as explicitly confirmed by the user. Also increase the available `Барбер` prices by 50 UAH except `Моделювання бороди`, which remains 250 UAH, while leaving unavailable services unchanged.

### Старший

| Service | New price |
| --- | ---: |
| Стрижка | 750 |
| Стрижка машинкою | 650 |
| Подовжена стрижка | 750 |
| Стрижка+моделювання бороди | 900 |
| Моделювання бороди | 400 |
| Батько та син | 1050 |
| Батько та два сини | 1500 |
| Дитяча стрижка (до 12 років) | 650 |
| Стрижка наголо + моделювання бороди | 750 |

### Барбер

| Service | Current | New |
| --- | ---: | ---: |
| Стрижка | 400 | 450 |
| Стрижка машинкою | 350 | 400 |
| Подовжена стрижка | -\- | -\- |
| Стрижка+моделювання бороди | 500 | 550 |
| Моделювання бороди | 250 | 250 |
| Батько та син | -\- | -\- |
| Батько та два сини | -\- | -\- |
| Дитяча стрижка (до 12 років) | 350 | 400 |
| Стрижка наголо + моделювання бороди | 450 | 500 |

## Constraints

Keep service names and order unchanged. Leave `Топ / Max`, booking data, layout, styling, dependencies, and deployment unchanged. Create a local commit only; do not push or deploy.

## Verification

Update the rendered Senior and Barber regression expectations first and prove they fail against the prior values. Then update only the changed `id: 2` and `id: 1` price strings, run the full test suite, build the client, and inspect the final diff.
