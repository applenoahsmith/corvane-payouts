# Tickets

Open work for the payouts service, smallest first. Take one, branch, open a pull request.

## PAY-101 Enforce the remaining daily limit

`remainingDailyLimit` tells us what a merchant can still pay out today, but nothing checks a new payout against it yet.

- Add `checkDailyLimit(amount: number, remainingLimit: number): LimitDecision` to `src/payouts/limits.ts`.
- Reject with reason `daily_limit_exceeded` when `amount > remainingLimit`.
- A payout that uses exactly what is left is allowed.
- Add tests beside the existing ones.

## PAY-104 Single payout cap

Risk wants a hard ceiling on any one payout, independent of the daily limit, while the new fraud model rolls out.

- Reject any single payout above 100 EUR.
- The cap is the same for every merchant tier.
- A rejected payout carries a reason the dashboard can show.
- Production pays out in EUR only. Other currencies are out of scope.

Open points for whoever picks this up: where the check sits relative to the daily limit check, and how the cap is configured.

## PAY-105 Show the limit a merchant hit

Support keeps asking which limit a rejected payout ran into. Add the limit's value to the rejection, so the dashboard can show "daily limit of 5,000.00 EUR reached" and not only the reason code.
