export interface CallOptions {
  /** How long to wait for the ledger before giving up, in milliseconds. */
  timeoutMs: number
}

export type HoldReason = 'manual_review' | 'limit_check' | 'chargeback'

export interface HoldRequest {
  payoutId: string
  /** Amount to hold, in minor units. */
  amount: number
  reason: HoldReason
}

export interface Hold extends HoldRequest {
  id: string
  /** ISO 8601 time, UTC. */
  placedAt: string
}

/** The ledger service's client. Every call takes its own timeout. */
export interface LedgerClient {
  placeHold(request: HoldRequest, options: CallOptions): Promise<Hold>
  releaseHold(holdId: string, options: CallOptions): Promise<void>
}
