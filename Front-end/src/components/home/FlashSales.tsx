import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import FlashSaleCard from "./FlashSaleCard";
import type { FlashSaleProduct } from "../../types/product";

type FlashSalesProps = {
  products: FlashSaleProduct[];
};

export default function FlashSales({ products = [] }: FlashSalesProps) {
  if (!products.length) return null;

  // Max 10 cards in general
  const displayedProducts = products.slice(0, 10);

  // Group into pairs of 2 for the 2-lined tablet Swiper
  const tabletPairs: FlashSaleProduct[][] = [];
  for (let i = 0; i < displayedProducts.length; i += 2) {
    tabletPairs.push(displayedProducts.slice(i, i + 2));
  }

  return (
    <section className="w-full max-w-[1440px] mx-auto py-6 px-4 sm:px-6 lg:px-[8.5%] text-left">
      {/* Header Row */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
          Flash Sales
        </h2>

        <Link
          to="/catalog?special=Flash+Sale"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-500 hover:text-black transition-colors"
        >
          View all
          <span className="text-base leading-none">›</span>
        </Link>
      </div>

      {/* 1. Mobile (< 640px): 1-Row Swiper (Original 200px width) */}
      <div className="block sm:hidden -mx-4">
        <Swiper
          slidesPerView="auto"
          spaceBetween={16}
          slidesOffsetBefore={16}
          slidesOffsetAfter={16}
        >
          {displayedProducts.map((product) => (
            <SwiperSlide key={product.id} className="!w-[200px]">
              <FlashSaleCard {...product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* 2. Tablet (640px - 1023px): 2-Lined Swiper (Original 396px width) */}
      <div className="hidden sm:block lg:hidden -mx-6 px-6">
        <Swiper
          slidesPerView="auto"
          spaceBetween={20}
          slidesOffsetBefore={20}
          slidesOffsetAfter={20}
        >
          {tabletPairs.map((pair, idx) => (
            <SwiperSlide key={idx} className="!w-[396px]">
              <div className="flex flex-col gap-6">
                {pair.map((product) => (
                  <FlashSaleCard key={product.id} {...product} />
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* 3. Desktop (>= 1024px): 4 Cards Per Row (2 rows total) */}
      <div className="hidden lg:grid grid-cols-4 gap-6 justify-items-center w-full">
        {displayedProducts.map((product) => (
          <FlashSaleCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
}
