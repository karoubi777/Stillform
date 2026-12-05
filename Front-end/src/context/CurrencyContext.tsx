import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { useLocalStorage } from "../hooks/useStorage";
import {
  FALLBACK_RATES,
  convertCurrency,
  formatCurrency,
  type CurrencyCode,
} from "../hooks/currency";

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  rates: Record<CurrencyCode, number>;
  isLoadingRates: boolean;
  convertPrice: (amountInUsd: number) => number;
  formatPrice: (amountInUsd: number, decimals?: number) => string; // <-- optional 2nd arg fixed
};

const CurrencyContext = createContext<CurrencyContextValue | undefined>(
  undefined,
);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useLocalStorage<CurrencyCode>(
    "stillform_currency",
    "USD",
  );
  const [rates, setRates] =
    useState<Record<CurrencyCode, number>>(FALLBACK_RATES);
  const [isLoadingRates, setIsLoadingRates] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRates() {
      setIsLoadingRates(true);
      try {
        const res = await fetch(
          "https://api.frankfurter.app/latest?from=USD&to=EUR,GBP,AUD",
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("Failed to fetch exchange rates");

        const data = (await res.json()) as {
          rates?: Partial<Record<CurrencyCode, number>>;
        };

        if (data.rates) {
          setRates({
            USD: 1,
            EUR: data.rates.EUR ?? FALLBACK_RATES.EUR,
          });
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setRates(FALLBACK_RATES);
        }
      } finally {
        setIsLoadingRates(false);
      }
    }

    loadRates();
    return () => controller.abort();
  }, []);

  const convertPrice = useCallback(
    (amountInUsd: number) => convertCurrency(amountInUsd, currency, rates),
    [currency, rates],
  );

  const formatPrice = useCallback(
    (amountInUsd: number, decimals = 2) =>
      formatCurrency(amountInUsd, currency, rates, decimals),
    [currency, rates],
  );

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        rates,
        isLoadingRates,
        convertPrice,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used inside CurrencyProvider");
  }
  return ctx;
}
