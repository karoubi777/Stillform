import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites";
import { useProductsByIdsQuery } from "../hooks/queries/useProductQueries";
import Spinner from "../components/shared/Spinner";
import CatalogProductGrid from "../components/catalog/CatalogProductGrid";

const PAGE_SIZE = 9;

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const [currentPage, setCurrentPage] = useState(1);

  const { data: favoriteProducts = [], isPending } =
    useProductsByIdsQuery(favoriteIds);

  const isLoading = favoriteIds.length > 0 && isPending;

  const totalPages = Math.max(
    1,
    Math.ceil(favoriteProducts.length / PAGE_SIZE),
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return favoriteProducts.slice(start, start + PAGE_SIZE);
  }, [favoriteProducts, safePage]);

  return (
    <div className="w-full bg-white min-h-[75vh] py-6 sm:py-8 px-4 sm:px-6 lg:px-[8.5%] max-w-[1440px] mx-auto text-left">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-gray-500 mb-6"
      >
        <Link to="/" className="hover:text-gray-900 transition-colors">
          Homepage
        </Link>
        <span>&rsaquo;</span>
        <span className="text-gray-700 font-medium">Favorites</span>
      </nav>

      <div className="flex items-baseline justify-between border-b border-gray-100 pb-4 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Favorites
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            {favoriteIds.length}{" "}
            {favoriteIds.length === 1 ? "item" : "items"} saved
          </p>
        </div>

        {favoriteProducts.length > 0 && (
          <Link
            to="/catalog"
            className="text-xs font-semibold text-[#3B72D9] hover:underline"
          >
            Continue shopping &rarr;
          </Link>
        )}
      </div>

      {isLoading ? (
        <div className="py-20">
          <Spinner size="lg" label="Loading your favorites..." />
        </div>
      ) : favoriteProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 sm:py-24 text-center max-w-[420px] mx-auto">
          <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-[#FF3B16] mb-4">
            <svg
              className="w-8 h-8 fill-none stroke-current"
              strokeWidth={1.7}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
          </div>

          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
            Your wishlist is empty
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-6 leading-relaxed">
            Tap the heart icon on any product in our catalog to save it to your
            wishlist and revisit it later.
          </p>

          <Link
            to="/catalog"
            className="inline-flex items-center justify-center px-6 h-[44px] rounded bg-[#3B72D9] hover:bg-[#2C62C9] active:scale-95 text-white text-xs sm:text-sm font-semibold tracking-wide transition shadow-sm"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <CatalogProductGrid
          products={paginatedProducts}
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}