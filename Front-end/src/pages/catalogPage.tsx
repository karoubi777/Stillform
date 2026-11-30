import { useState } from "react";
import {
  useCatalogProductsQuery,
  useRelatedProductsQuery,
} from "../hooks/queries/useProductQueries";
import { useCatalogFilter } from "../hooks/useCatalogFilter";

import Spinner from "../components/shared/Spinner";
import CatalogToolbar from "../components/catalog/CatalogToolbar";
import FilterSidebar from "../components/catalog/FilterSidebar";
import CatalogProductGrid from "../components/catalog/CatalogProductGrid";
import CatalogNotFound from "../components/catalog/ProductNotFound";

export default function Catalogpage() {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const { data: catalogProducts = [], isPending: isLoadingCatalog } =
    useCatalogProductsQuery();
  const { data: relatedProducts = [] } = useRelatedProductsQuery();

  const {
    filters,
    sortBy,
    setSortBy,
    pageSize,
    setPageSize,
    currentPage,
    setCurrentPage,
    filteredProducts,
    paginatedProducts,
    totalPages,
    activeFilterCount,
    pageTitle,
    handleFilterChange,
    handleResetFilters,
    minLimit,
    maxLimit,
  } = useCatalogFilter(catalogProducts);

  return (
    <div className="w-full bg-white min-h-screen pb-14 text-left">
      <CatalogToolbar
        title={pageTitle}
        totalCount={filteredProducts.length}
        sortBy={sortBy}
        onSortChange={setSortBy}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        onOpenMobileFilter={() => setIsMobileFilterOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[8.5%] pt-6 flex items-start gap-8">
        <FilterSidebar
          allProducts={catalogProducts}
          filteredCount={filteredProducts.length}
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleResetFilters}
          minLimit={minLimit}
          maxLimit={maxLimit}
          isMobileOpen={isMobileFilterOpen}
          onCloseMobile={() => setIsMobileFilterOpen(false)}
        />

        <div className="flex-1 min-w-0">
          {isLoadingCatalog ? (
            <div className="py-20">
              <Spinner size="lg" label="Loading products..." />
            </div>
          ) : paginatedProducts.length === 0 ? (
            <CatalogNotFound
              searchQuery={
                filters.searchQuery ||
                (filters.specialCategory !== "All"
                  ? filters.specialCategory
                  : "")
              }
              recommendedProducts={relatedProducts}
              onResetFilters={handleResetFilters}
            />
          ) : (
            <CatalogProductGrid
              products={paginatedProducts}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>
    </div>
  );
}
