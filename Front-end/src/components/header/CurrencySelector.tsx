import { useState, useRef, useEffect } from "react";
import { useCurrency } from "../../context/CurrencyContext";
import {
  SUPPORTED_CURRENCIES,
  getCurrencySymbol,
  type CurrencyCode,
} from "../../hooks/currency";

type CurrencySelectorProps = {
  variant?: "dropdown" | "pills";
  triggerClassName?: string;
};

export default function CurrencySelector({
  variant = "dropdown",
  triggerClassName = "",
}: CurrencySelectorProps) {
  const { currency, setCurrency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // One-tap pill switcher (ideal for mobile drawer)
  if (variant === "pills") {
    return (
      <div className="flex items-center gap-1.5">
        {SUPPORTED_CURRENCIES.map((code) => {
          const isActive = code === currency;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              aria-pressed={isActive}
              className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-[#272c37] dark:text-[#8c929e] dark:hover:text-[#d4d6dc]"
              }`}
            >
              {code}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select currency"
        className={`flex items-center gap-1 py-1 px-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${triggerClassName}`}
      >
        <span>{currency}</span>
        <svg
          className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="Currencies"
          className="
            absolute left-0 top-full mt-1.5 z-50 w-[124px] py-1 rounded-md shadow-xl
            bg-white border border-gray-200
            dark:bg-[#171a21] dark:border-[#2c313d]
          "
        >
          {SUPPORTED_CURRENCIES.map((code: CurrencyCode) => {
            const isSelected = code === currency;
            const symbol = getCurrencySymbol(code);

            return (
              <li key={code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    setCurrency(code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "font-bold text-primary bg-blue-50/70 dark:bg-[#1e2a3d]"
                      : "text-gray-700 hover:bg-gray-100 dark:text-[#d4d6dc] dark:hover:bg-[#272c37]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{code}</span>
                    <span className="text-[11px] text-gray-400 dark:text-[#6e7480]">
                      {symbol}
                    </span>
                  </span>

                  {isSelected && (
                    <svg
                      className="w-3.5 h-3.5 text-primary shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
