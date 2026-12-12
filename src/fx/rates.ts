export interface FxProvider {
  /** Converts an amount in minor units from one currency to another, rounded to the nearest minor unit. */
  convert(amountMinor: number, fromCurrency: string, toCurrency: string): number
}

/**
 * An FX provider backed by a fixed table. A rate is quoted per one unit of the
 * first currency: `{ 'EUR/USD': 1.08 }` means 1 EUR buys 1.08 USD.
 */
export function createTableFx(rates: Record<string, number>): FxProvider {
  return {
    convert(amountMinor, fromCurrency, toCurrency) {
      if (fromCurrency === toCurrency) return amountMinor

      const direct = rates[`${fromCurrency}/${toCurrency}`]
      if (direct !== undefined) return Math.round(amountMinor * direct)

      const inverse = rates[`${toCurrency}/${fromCurrency}`]
      if (inverse !== undefined) return Math.round(amountMinor / inverse)

      throw new Error(`No rate for ${fromCurrency}/${toCurrency}`)
    },
  }
}
