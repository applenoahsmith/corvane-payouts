# corvane-payouts

The payout rules service for Corvane Payments: who can be paid out, how much, in which currency, and when the money is held.

## Layout

| Path | What it holds |
|---|---|
| `src/payouts/` | Payout requests and the limits that apply to them. Every payout decision goes through `decidePayout` in `request.ts`. |
| `src/fx/` | FX rates and payout quotes in other currencies |
| `src/ledger/` | Holds placed in the ledger service |
| `TICKETS.md` | Open work, smallest first |

All amounts are integers in minor units (cents). `10_000` is 100.00 EUR.

## Running the tests

Node 24 or later runs the TypeScript sources directly, so there is nothing to install or build.

```bash
npm test
```

## Conventions

- One module per rule set, with its tests beside it as `*.test.ts`.
- A rule that rejects a payout returns a decision with a `reason` the dashboard can show. It never throws.
- Calls to other services take their timeout inline at the call, in milliseconds.
- Work on a branch named after the ticket (`pay-101-daily-limit`) and open a pull request against `main`. A pull request merges once its checks pass.
