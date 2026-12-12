import type { FxProvider } from './rates.ts'

/** Corvane's conversion fee, in basis points of the converted amount. */
export const FX_FEE_BPS = 50

export interface PayoutQuote {
  fromCurrency: string
  toCurrency: string
  /** What the merchant sends, in minor units of `fromCurrency`. */
  amountMinor: number
  /** What that is worth before the fee, in minor units of `toCurrency`. */
  convertedMinor: number
  /** The conversion fee, in minor units of `toCurrency`. */
  feeMinor: number
  /** What arrives after the fee, in minor units of `toCurrency`. */
  payoutMinor: number
}

/** The fee on a converted amount, rounded up to a whole minor unit. */
export function fxFee(convertedMinor: number): number {
  return Math.ceil((convertedMinor * FX_FEE_BPS) / 10_000)
}

/** Whether a provider can price a pair at all. Used by the dashboard to grey out currencies. */
export function canQuote(fx: FxProvider, fromCurrency: string, toCurrency: string): boolean {
  try {
    fx.convert(100, fromCurrency, toCurrency)
    return true
  } catch {
    return false
  }
}
