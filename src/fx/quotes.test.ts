import assert from 'node:assert/strict'
import { test } from 'node:test'

import { canQuote, fxFee } from './quotes.ts'
import { createTableFx } from './rates.ts'

test('the fee is 0.5% of the converted amount, rounded up', () => {
  assert.equal(fxFee(10_000), 50)
  assert.equal(fxFee(10_001), 51)
  assert.equal(fxFee(0), 0)
})

test('canQuote reports which pairs a provider can price', () => {
  const fx = createTableFx({ 'EUR/USD': 1.08 })

  assert.equal(canQuote(fx, 'EUR', 'USD'), true)
  assert.equal(canQuote(fx, 'EUR', 'JPY'), false)
})
