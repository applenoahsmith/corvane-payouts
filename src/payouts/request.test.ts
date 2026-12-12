import assert from 'node:assert/strict'
import { test } from 'node:test'

import { decidePayout } from './request.ts'
import type { PayoutRequest } from './types.ts'

const request = (over: Partial<PayoutRequest> = {}): PayoutRequest => ({
  merchantId: 'm_1',
  amount: 5_000,
  currency: 'EUR',
  requestedAt: '2026-12-01T09:00:00Z',
  ...over,
})

test('a small payout for a merchant with nothing paid out today goes through', () => {
  assert.deepEqual(decidePayout(request(), 'starter', []), { allowed: true })
})
