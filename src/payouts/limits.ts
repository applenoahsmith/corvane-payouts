import type { LimitDecision, MerchantTier, PayoutRecord } from './types.ts'

/** Daily payout limits per merchant tier, in minor units. */
export const DAILY_LIMITS: Record<MerchantTier, number> = {
  starter: 500_000,
  growth: 2_500_000,
  scale: 10_000_000,
}

export function dailyLimitFor(tier: MerchantTier): number {
  return DAILY_LIMITS[tier]
}

/** Total already paid out to a merchant on the given UTC day (`2026-12-01`), in minor units. */
export function paidOutOn(records: PayoutRecord[], merchantId: string, day: string): number {
  return records
    .filter((r) => r.merchantId === merchantId && r.status === 'sent' && r.requestedAt.startsWith(day))
    .reduce((sum, r) => sum + r.amount, 0)
}

/** What a merchant can still pay out today, never below zero. */
export function remainingDailyLimit(tier: MerchantTier, paidOut: number): number {
  return Math.max(0, dailyLimitFor(tier) - paidOut)
}

/**
 * Checks a payout amount against what the merchant can still pay out today, both in minor units.
 *
 * Rejects when `amount >= remainingLimit`, as PAY-101 specifies: a payout of exactly the remaining limit is rejected.
 */
export function checkDailyLimit(amount: number, remainingLimit: number): LimitDecision {
  if (amount >= remainingLimit) {
    return { allowed: false, reason: 'daily_limit_exceeded' }
  }
  return { allowed: true }
}
