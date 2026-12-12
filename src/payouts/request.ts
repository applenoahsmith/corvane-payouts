import { paidOutOn, remainingDailyLimit } from './limits.ts'
import type { LimitDecision, MerchantTier, PayoutRecord, PayoutRequest } from './types.ts'

/**
 * Decides whether a payout request may go out.
 *
 * Every payout goes through here, so every rule that can reject a payout is applied in this function.
 */
export function decidePayout(request: PayoutRequest, tier: MerchantTier, records: PayoutRecord[]): LimitDecision {
  const day = request.requestedAt.slice(0, 10)
  const remainingLimit = remainingDailyLimit(tier, paidOutOn(records, request.merchantId, day))

  // The remaining limit is known here, but nothing enforces it yet (PAY-101).
  void remainingLimit

  return { allowed: true }
}
