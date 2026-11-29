import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import ProductCard from "../shared/ProductCard";
import type { Product } from "../../types/product";

type Top100Props = {
  products: Product[];
};

export default function Top100({ products = [] }: Top100Props) {
  if (!products.length) return null;

  // Max 10 cards in all breakpoints
  const displayedProducts = products.slice(0, 10);

  return (
    <section className="w-full max-w-[1440px] mx-auto py-6 px-4 sm:px-6 lg:px-[8.5%]">
      {/* Header Row */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
          Top 100
        </h2>

        {/* Links to Catalog with Special Category */}
        <Link
          to="/catalog?special=Top+100"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-500 hover:text-black transition-colors"
        >
          View all
          <span className="text-base leading-none">&rsaquo;</span>
        </Link>
      </div>

      {/* 1. Mobile: 1 Row (Swiper) */}
      <div className="block sm:hidden -mx-4">
        <Swiper
          slidesPerView="auto"
          spaceBetween={16}
          slidesOffsetBefore={16}
          slidesOffsetAfter={16}
        >
          {displayedProducts.map((product) => (
            <SwiperSlide key={product.id} className="!w-[260px]">
              <ProductCard product={product} className="max-w-[300px]" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* 2. Tablet: Original 2-column grid */}
      <div className="hidden sm:grid lg:hidden grid-cols-2 gap-4 md:gap-6 justify-items-center w-full">
        {displayedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            className="max-w-[300px]"
          />
        ))}
      </div>

      {/* 3. Desktop: Exactly 1 single horizontal row (Swiper, never wraps) */}
      <div className="hidden lg:block">
        <Swiper slidesPerView="auto" spaceBetween={24} className="w-full">
          {displayedProducts.map((product) => (
            <SwiperSlide key={product.id} className="!w-[280px]">
              <ProductCard product={product} className="max-w-[300px]" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
