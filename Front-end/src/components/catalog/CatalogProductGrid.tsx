// src/components/catalog/CatalogProductGrid.tsx
import ProductCard from "../shared/ProductCard";
import CatalogPagination from "./CatalogPagination";
import type { Product } from "../../types/product";

interface CatalogProductGridProps {
  products: Product[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function CatalogProductGrid({
  products,
  currentPage,
  totalPages,
  onPageChange,
}: CatalogProductGridProps) {
  return (
    <div className="w-full">
      {/* Responsive Grid: 1 col on mobile, 2 on small tablet, 3 on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination Bar */}
      <CatalogPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
}
