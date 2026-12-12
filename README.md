# corvane-payouts

The payout rules service for Corvane Payments: who can be paid out, how much, and when.

## Layout

| Path | What it holds |
|---|---|
| `src/payouts/` | Payout requests and the limits that apply to them |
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
- Work on a branch named after the ticket (`pay-101-daily-limit`) and open a pull request against `main`.
