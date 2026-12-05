export type CurrencyCode = "USD" | "EUR";

export const SUPPORTED_CURRENCIES: CurrencyCode[] = ["USD", "EUR"];

// Fallback rates relative to base USD = 1 (used instantly before fetch completes or if offline)
export const FALLBACK_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
};

const CURRENCY_LOCALES: Record<CurrencyCode, string> = {
  USD: "en-US",
  EUR: "de-DE",
};

export function convertCurrency(
  amountInUsd: number,
  currency: CurrencyCode,
  rates: Record<CurrencyCode, number>,
): number {
  if (!Number.isFinite(amountInUsd)) return 0;
  const rate = rates[currency] ?? FALLBACK_RATES[currency] ?? 1;
  return amountInUsd * rate;
}

export function formatCurrency(
  amountInUsd: number,
  currency: CurrencyCode,
  rates: Record<CurrencyCode, number>,
  decimals = 2,
): string {
  const converted = convertCurrency(amountInUsd, currency, rates);
  return new Intl.NumberFormat(CURRENCY_LOCALES[currency] ?? "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(converted);
}

export function getCurrencySymbol(currency: CurrencyCode): string {
  const parts = new Intl.NumberFormat(CURRENCY_LOCALES[currency] ?? "en-US", {
    style: "currency",
    currency,
  }).formatToParts(0);
  return parts.find((p) => p.type === "currency")?.value ?? "$";
}
