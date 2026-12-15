import type { PayoutRecord } from '../payouts/types.ts'
import type { Hold, LedgerClient } from './client.ts'

/** Releases a hold once its payout has cleared. Releasing is quick, so it gets a short timeout. */
export async function releaseAfterClearing(client: LedgerClient, hold: Hold): Promise<void> {
  await client.releaseHold(hold.id, { timeoutMs: 5_000 })
}

/** Holds a payout's full amount in the ledger while a person reviews it. */
export async function holdForReview(client: LedgerClient, payout: PayoutRecord): Promise<Hold> {
  return client.placeHold(
    { payoutId: payout.id, amount: payout.amount, reason: 'manual_review' },
    { timeoutMs: 3_000 },
  )
}
