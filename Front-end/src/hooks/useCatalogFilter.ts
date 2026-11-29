// src/hooks/useCatalogFilter.ts
import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import type { Product, ProductFilterState, SortOption } from "../types/product";

const PRICE_MIN = 0;
const PRICE_MAX = 500;

export function useCatalogFilter(allProducts: Product[]) {
  const [searchParams] = useSearchParams();

  // Read URL query parameters
  const initialCategory = searchParams.get("category") || "All";
  const initialSpecial =
    searchParams.get("special") || searchParams.get("specialCategory") || "All";
  const initialSearch = searchParams.get("q") || "";
  const initialGender = searchParams.get("gender") || "All";

  const [filters, setFilters] = useState<ProductFilterState>({
    searchQuery: initialSearch,
    category: initialCategory,
    specialCategory: initialSpecial,
    specialCategories: [],
    gender: initialGender,
    brandSearch: "",
    brands: [],
    models: [],
    styles: [],
    colors: [],
    sizes: [],
    minPrice: PRICE_MIN,
    maxPrice: PRICE_MAX,
  });

  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get("sort") as SortOption) || "popular",
  );
  const [pageSize, setPageSize] = useState<number>(9);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sync state when URL search parameters change
  useEffect(() => {
    const urlSpecial =
      searchParams.get("special") ||
      searchParams.get("specialCategory") ||
      "All";

    setFilters((prev) => ({
      ...prev,
      gender: searchParams.get("gender") || "All",
      category: searchParams.get("category") || "All",
      specialCategory: urlSpecial,
      searchQuery: searchParams.get("q") || "",
    }));

    const urlSort = searchParams.get("sort") as SortOption | null;
    if (urlSort) setSortBy(urlSort);
    setCurrentPage(1);
  }, [searchParams]);

  function handleFilterChange(next: ProductFilterState) {
    setFilters(next);
    setCurrentPage(1);
  }

  function handleResetFilters() {
    setFilters({
      searchQuery: "",
      category: "All",
      specialCategory: "All",
      specialCategories: [],
      gender: "All",
      brandSearch: "",
      brands: [],
      models: [],
      styles: [],
      colors: [],
      sizes: [],
      minPrice: PRICE_MIN,
      maxPrice: PRICE_MAX,
    });
    setCurrentPage(1);
  }

  // Filter & Sort math
  const filteredProducts = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase();

    const filtered = allProducts.filter((product) => {
      // 1. URL Special Category (?special=Summer+Offer)
      if (filters.specialCategory !== "All") {
        const matchesSpecial = product.specialCategories?.some(
          (sc) => sc.toLowerCase() === filters.specialCategory.toLowerCase(),
        );
        if (!matchesSpecial) return false;
      }

      // 2. Checkbox Special Categories
      if (filters.specialCategories && filters.specialCategories.length > 0) {
        const matchesAny = filters.specialCategories.some((filterSc) =>
          product.specialCategories?.some(
            (prodSc) => prodSc.toLowerCase() === filterSc.toLowerCase(),
          ),
        );
        if (!matchesAny) return false;
      }

      // 3. Gender
      if (
        filters.gender !== "All" &&
        product.gender?.toLowerCase() !== filters.gender.toLowerCase()
      ) {
        return false;
      }

      // 4. Regular Category
      if (
        filters.category !== "All" &&
        product.category?.toLowerCase() !== filters.category.toLowerCase()
      ) {
        return false;
      }

      // 5. Search Text Query
      if (q) {
        const matchesQuery =
          product.name.toLowerCase().includes(q) ||
          product.brand.toLowerCase().includes(q) ||
          (product.description?.toLowerCase().includes(q) ?? false) ||
          (product.model?.toLowerCase().includes(q) ?? false) ||
          (product.style?.toLowerCase().includes(q) ?? false) ||
          (product.category?.toLowerCase().includes(q) ?? false) ||
          product.specialCategories?.some((sc) => sc.toLowerCase().includes(q));
        if (!matchesQuery) return false;
      }

      // 6. Brands
      if (
        filters.brands.length > 0 &&
        !filters.brands.includes(product.brand)
      ) {
        return false;
      }

      // 7. Models
      if (
        filters.models.length > 0 &&
        (!product.model || !filters.models.includes(product.model))
      ) {
        return false;
      }

      // 8. Styles
      if (
        filters.styles.length > 0 &&
        (!product.style || !filters.styles.includes(product.style))
      ) {
        return false;
      }

      // 9. Colors
      if (filters.colors.length > 0) {
        const hasColor = product.variants?.some((v) =>
          filters.colors.includes(v.color.name),
        );
        if (!hasColor) return false;
      }

      // 10. Sizes
      if (filters.sizes.length > 0) {
        const hasSize = product.variants?.some((v) =>
          filters.sizes.includes(v.size ?? "One Size"),
        );
        if (!hasSize) return false;
      }

      // 11. Price Range
      if (
        product.price < filters.minPrice ||
        product.price > filters.maxPrice
      ) {
        return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return (b.rating || 0) - (a.rating || 0);
        default:
          return (b.reviews || 0) - (a.reviews || 0);
      }
    });
  }, [allProducts, filters, sortBy]);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, currentPage, pageSize]);

  const activeFilterCount =
    (filters.specialCategories?.length || 0) +
    filters.brands.length +
    filters.models.length +
    filters.styles.length +
    filters.colors.length +
    filters.sizes.length +
    (filters.minPrice > PRICE_MIN || filters.maxPrice < PRICE_MAX ? 1 : 0);

  const pageTitle = filters.searchQuery
    ? `Results for "${filters.searchQuery}"`
    : filters.specialCategory !== "All"
      ? filters.specialCategory
      : filters.category !== "All"
        ? filters.category
        : "All Products";

  return {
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
    minLimit: PRICE_MIN,
    maxLimit: PRICE_MAX,
  };
}
