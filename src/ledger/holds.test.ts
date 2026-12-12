import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { Hold, LedgerClient } from './client.ts'
import { releaseAfterClearing } from './holds.ts'

test('releaseAfterClearing releases the hold it is given', async () => {
  const released: string[] = []
  const client: LedgerClient = {
    placeHold: async () => {
      throw new Error('not used')
    },
    releaseHold: async (holdId) => {
      released.push(holdId)
    },
  }
  const hold: Hold = {
    id: 'hold_7',
    payoutId: 'po_7',
    amount: 42_000,
    reason: 'manual_review',
    placedAt: '2026-12-01T09:00:00Z',
  }

  await releaseAfterClearing(client, hold)

  assert.deepEqual(released, ['hold_7'])
})
