export type MerchantTier = 'starter' | 'growth' | 'scale'

export interface PayoutRequest {
  merchantId: string
  /** Amount in minor units (cents). */
  amount: number
  currency: string
  /** ISO 8601 time, UTC. */
  requestedAt: string
}

export interface PayoutRecord extends PayoutRequest {
  id: string
  status: 'sent' | 'failed' | 'held'
}

export type RejectionReason = 'daily_limit_exceeded'

export type LimitDecision = { allowed: true } | { allowed: false; reason: RejectionReason }
