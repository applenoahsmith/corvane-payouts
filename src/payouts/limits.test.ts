import assert from 'node:assert/strict'
import { test } from 'node:test'

import { dailyLimitFor, paidOutOn, remainingDailyLimit } from './limits.ts'
import type { PayoutRecord } from './types.ts'

const record = (over: Partial<PayoutRecord>): PayoutRecord => ({
  id: 'po_1',
  merchantId: 'm_1',
  amount: 10_000,
  currency: 'EUR',
  requestedAt: '2026-12-01T09:00:00Z',
  status: 'sent',
  ...over,
})

test('each tier has its own daily limit', () => {
  assert.equal(dailyLimitFor('starter'), 500_000)
  assert.equal(dailyLimitFor('scale'), 10_000_000)
})

test('paidOutOn sums only sent payouts of that merchant and day', () => {
  const records = [
    record({ id: 'po_1', amount: 10_000 }),
    record({ id: 'po_2', amount: 25_000 }),
    record({ id: 'po_3', amount: 99_000, status: 'failed' }),
    record({ id: 'po_4', amount: 40_000, merchantId: 'm_2' }),
    record({ id: 'po_5', amount: 70_000, requestedAt: '2026-12-02T00:00:01Z' }),
  ]

  assert.equal(paidOutOn(records, 'm_1', '2026-12-01'), 35_000)
})

test('remainingDailyLimit never goes below zero', () => {
  assert.equal(remainingDailyLimit('starter', 120_000), 380_000)
  assert.equal(remainingDailyLimit('starter', 900_000), 0)
})
