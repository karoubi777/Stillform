import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import MegaMenu from "./MegaMenu";
import CartDropdown from "./CartDropdown";
import MobileCartSheet from "./MobileCartSheet";
import { useCart } from "../../context/CartContext";
import type { Product, CartItem } from "../../types/product";
import { useLocalStorage } from "../../hooks/useStorage";
import ThemeToggle from "./ThemeToggle";
import {
  CATEGORIES,
  buildCatalogUrl,
  type CategoryName,
} from "../../data/header";

type HeaderProps = {
  products?: Product[];
  cartItems?: CartItem[]; // kept optional for backwards compatibility; CartContext is the source of truth
  onMenuClick?: () => void;
};

export default function Header({ products = [], onMenuClick }: HeaderProps) {
  const { totalItemsCount } = useCart();
  const [currency, setCurrency] = useLocalStorage<"EUR" | "USD">(
    "stillform_currency",
    "EUR",
  );

  const [language, setLanguage] = useLocalStorage<"Deutsch" | "English">(
    "stillform_language",
    "Deutsch",
  );

  // 1. Smart Sticky Scroll Logic
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 50) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }
      if (currentScrollY > lastScrollY.current + 10) {
        setIsVisible(false);
        setIsCartOpen(false);
        setActiveCategory(null);
      } else if (currentScrollY < lastScrollY.current - 10) {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Mega Menu Hover Timers
  const [activeCategory, setActiveCategory] = useState<CategoryName | null>(
    null,
  );
  const hoverTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  function handleMouseEnter(category: CategoryName) {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveCategory(category);
    }, 250);
  }

  function handleMouseLeave() {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setActiveCategory(null);
    }, 200);
  }

  function clearCloseTimer() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  }

  // 3. Cart State
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white shadow-xs transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* ================= MOBILE HEADER (< 640px) ================= */}
        <div className="flex flex-col gap-4 w-full px-4 py-2.5 min-[640px]:hidden bg-surface border-b border-line">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full h-[32px]">
            {/* Left: Hamburger */}
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={onMenuClick}
                aria-label="Open menu"
                className="p-1 text-ink active:scale-95 transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              </button>
            </div>

            {/* Center: Always Dead-Center Logo */}
            <Link
              to="/"
              className="flex items-center gap-1.5 justify-self-center"
            >
              <svg
                className="h-6 w-6 text-brand-indigo"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.7 2.39-6.314H5.106m2.394 6.314L5.106 5.272" />
              </svg>
              <span className="text-xl font-bold tracking-tight text-ink">
                Stillform
              </span>
            </Link>

            {/* Right: Theme Toggle + Cart */}
            <div className="flex items-center justify-end gap-3 pr-1.5">
              <ThemeToggle className="text-ink-muted hover:text-ink" />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsCartOpen((prev) => !prev);
                }}
                aria-label="Open cart"
                className="relative p-0.5 text-ink"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M5 8h14l1 13H4L5 8Z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-success text-[10px] font-bold text-white">
                    {totalItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          <SearchBar products={products} />
        </div>

        {/* ================= TABLET & DESKTOP HEADER (>= 640px) ================= */}
        <div className="hidden min-[640px]:block w-full border-b border-gray-100">
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 xl:px-14 py-3 min-h-[56px] max-w-[1680px] mx-auto">
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <svg
                className="w-8 h-8 text-brand-indigo"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.7 2.39-6.314H5.106m2.394 6.314L5.106 5.272"
                />
              </svg>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Stillform
              </span>
            </Link>

            <div className="w-full max-w-[345px] min-w-[200px]">
              <SearchBar products={products} />
            </div>

            <nav className="hidden min-[1024px]:flex items-center gap-6 text-xs text-gray-500 font-medium whitespace-nowrap">
              <Link to="/about" className="hover:text-black transition">
                About us
              </Link>
              <Link to="/blog" className="hover:text-black transition">
                Blog
              </Link>
              <Link to="/contact" className="hover:text-black transition">
                Contact Us
              </Link>
              <Link to="/contact" className="hover:text-black transition">
                Help &amp; support
              </Link>
            </nav>

            <div className="flex items-center gap-3 text-gray-400 shrink-0">
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-gray-700 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-gray-700 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Telegram"
                className="hover:text-gray-700 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Dark Nav Row */}

          <div className="w-full bg-gray-800 text-white">
            <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-14 h-[48px] lg:h-[80px] max-w-[1680px] mx-auto text-xs">
              <div className="flex items-center gap-6 shrink-0">
                <button
                  type="button"
                  onClick={onMenuClick}
                  className="flex items-center gap-2 font-semibold hover:text-gray-300"
                >
                  <span>☰</span> Categories
                </button>
                <div className="flex items-center gap-3 text-neutral-300 text-[11px]">
                  {/* Currency */}
                  <div className="relative">
                    <select
                      value={currency}
                      onChange={(e) =>
                        setCurrency(e.target.value as "USD" | "EUR")
                      }
                      className="appearance-none bg-transparent pr-4 cursor-pointer outline-none"
                      aria-label="Select currency"
                    >
                      <option value="USD" className="bg-neutral-900 text-white">
                        USD
                      </option>
                      <option value="EUR" className="bg-neutral-900 text-white">
                        EUR
                      </option>
                    </select>

                    <span className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                      ▾
                    </span>
                  </div>

                  {/* Language */}
                  <div className="relative">
                    <select
                      value={language}
                      onChange={(e) =>
                        setLanguage(e.target.value as "English" | "Deutsch")
                      }
                      className="appearance-none bg-transparent pr-4 cursor-pointer outline-none"
                      aria-label="Select language"
                    >
                      <option
                        value="English"
                        className="bg-neutral-900 text-white"
                      >
                        English
                      </option>
                      <option
                        value="Deutsch"
                        className="bg-neutral-900 text-white"
                      >
                        Deutsch
                      </option>
                    </select>

                    <span className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                      ▾
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-neutral-300 text-[11px]">
                    {/* Currency select */}
                    {/* Language select */}
                    <ThemeToggle className="text-neutral-300 hover:text-white hover:bg-neutral-700/60" />
                  </div>
                </div>
              </div>

              <div className="hidden min-[1100px]:flex items-center gap-3 px-6 border-x border-neutral-700/60 h-full">
                <div className="w-6 h-6 rounded bg-neutral-700 flex items-center justify-center text-xs">
                  ⚡
                </div>
                <div className="leading-tight text-left">
                  <p className="font-bold text-[11px] text-white">
                    Weekly Men&apos;s Toiletries Coupons.
                  </p>
                  <p className="text-[9px] text-neutral-400">
                    We extend exclusive discounts to our male clientele
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6 shrink-0 text-neutral-200">
                <Link to="/auth" className="hover:text-white">
                  Sign in
                </Link>

                <Link
                  to="/favorites"
                  className="flex items-center gap-1.5 hover:text-white transition text-neutral-200"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                  </svg>
                  <span>Favorites</span>
                </Link>
                <div className="relative">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsCartOpen((prev) => !prev);
                    }}
                    className="flex items-center gap-1.5 hover:text-white transition"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25c-.67 0-1.189-.578-1.119-1.243l1.263-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119.993z"
                      />
                    </svg>
                    <span>Cart</span>
                    {totalItemsCount > 0 && (
                      <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-success text-white text-[10px] font-bold">
                        {totalItemsCount}
                      </span>
                    )}
                  </button>

                  <CartDropdown
                    isOpen={isCartOpen}
                    onClose={() => setIsCartOpen(false)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Categories Nav & MegaMenu */}
          <div
            onMouseLeave={handleMouseLeave}
            className="relative max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14"
          >
            <nav className="flex items-center justify-between gap-4 h-[42px] overflow-x-auto whitespace-nowrap text-xs text-gray-600 scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  to={buildCatalogUrl(cat)}
                  onMouseEnter={() => handleMouseEnter(cat)}
                  onClick={() => setActiveCategory(null)}
                  className={`shrink-0 py-2 transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "text-selected font-semibold"
                      : "hover:text-black"
                  }`}
                >
                  {cat}
                </Link>
              ))}
            </nav>

            <MegaMenu
              activeCategory={activeCategory}
              onMouseEnter={clearCloseTimer}
              onMouseLeave={handleMouseLeave}
              onSelectLink={() => setActiveCategory(null)}
            />
          </div>
        </div>
      </header>

      <MobileCartSheet
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
}
