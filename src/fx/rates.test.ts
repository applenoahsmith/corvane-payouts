import assert from 'node:assert/strict'
import { test } from 'node:test'

import { createTableFx } from './rates.ts'

const fx = createTableFx({ 'EUR/USD': 1.08, 'GBP/EUR': 1.2 })

test('the same currency converts to itself', () => {
  assert.equal(fx.convert(12_345, 'EUR', 'EUR'), 12_345)
})

test('a quoted pair converts at its rate', () => {
  assert.equal(fx.convert(10_000, 'EUR', 'USD'), 10_800)
})

test('an unknown pair is an error', () => {
  assert.throws(() => fx.convert(10_000, 'EUR', 'JPY'), /No rate for EUR\/JPY/)
})
