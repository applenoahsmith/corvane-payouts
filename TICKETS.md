# Tickets

Open work for the payouts service, smallest first. Take one, branch, open a pull request.

> **Test freeze until PAY-108 lands.** The test suite is moving to table-driven cases, and that change rewrites every `*.test.ts` file. Don't add or change tests in other tickets: your cases would be lost in the move. Run `npm test` before you open a pull request.

## PAY-101 Enforce the remaining daily limit

`decidePayout` works out what a merchant can still pay out today, but nothing enforces it yet.

- Add `checkDailyLimit(amount: number, remainingLimit: number): LimitDecision` to `src/payouts/limits.ts`.
- It rejects with reason `daily_limit_exceeded` when `amount > remainingLimit`, and allows the payout otherwise.
- Call it from `decidePayout` in `src/payouts/request.ts`.

## PAY-102 Quote a payout in another currency

The dashboard needs to show a merchant what will arrive before they confirm a payout in another currency.

- Add `quotePayout(fx: FxProvider, amountMinor: number, fromCurrency: string, toCurrency: string): PayoutQuote` to `src/fx/quotes.ts`.
- Convert with `fx.convert(amountMinor, fromCurrency, toCurrency)`, take `fxFee` off the converted amount, and fill in every field of `PayoutQuote`.
- When both currencies are the same there is no conversion and no fee.

## PAY-103 Hold a payout for manual review

Risk can flag a payout for review. The funds must be held in the ledger while a person looks at it.

- Add `holdForReview(client: LedgerClient, payout: PayoutRecord): Promise<Hold>` to `src/ledger/holds.ts`.
- It places a `manual_review` hold for the payout's full amount and returns the hold.
- Placing a hold is slow when the ledger is busy, so give the call 30 seconds: pass `{ timeoutMs: 30_000 }` inline, the way `releaseAfterClearing` passes its timeout.

## PAY-104 Single payout cap

Risk wants a hard ceiling on any one payout, independent of the daily limit, while the new fraud model rolls out.

- Reject any single payout above 100 EUR.
- The cap is the same for every merchant tier.
- A rejected payout carries a reason the dashboard can show.
- Production pays out in EUR only. Other currencies are out of scope.

Open points for whoever picks this up: where the check sits relative to the daily limit check, and how the cap is configured.

## PAY-105 Show the limit a merchant hit

Support keeps asking which limit a rejected payout ran into. Add the limit's value to the rejection, so the dashboard can show "daily limit of 5,000.00 EUR reached" and not only the reason code.

## PAY-106 Reject malformed currency codes early

`createTableFx` answers "No rate for eur/USD" when a caller passes a lowercase code, which reads like a missing rate. Check both codes first and fail with a message that names the bad code. A valid code is three uppercase letters.
