import type { Hold, LedgerClient } from './client.ts'

/** Releases a hold once its payout has cleared. Releasing is quick, so it gets a short timeout. */
export async function releaseAfterClearing(client: LedgerClient, hold: Hold): Promise<void> {
  await client.releaseHold(hold.id, { timeoutMs: 5_000 })
}
