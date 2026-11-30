import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import TrendingCard from "./TrendingCard";
import type { TrendingProduct } from "../../types/product";

type TrendingMustHaveProps = {
  products: TrendingProduct[];
};

export default function TrendingMustHave({
  products = [],
}: TrendingMustHaveProps) {
  if (!products.length) return null;

  return (
    <section
      className="
        w-full mx-auto py-6
        max-w-[438px] px-4
        sm:max-w-[991px] sm:px-6
        lg:max-w-[1440px] lg:px-[8.5%]
      "
    >
      {/* Header Row */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 capitalize">
          Trending must-haves
        </h2>

        {/* Links to Catalog with Special Category */}
        <Link
          to="/catalog?special=Trending"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-500 hover:text-black transition-colors"
        >
          View all
          <span className="text-base leading-none">›</span>
        </Link>
      </div>

      {/* 1. Mobile: 1 line (Swiper) with max 6 products */}
      <div className="block sm:hidden -mx-4">
        <Swiper
          slidesPerView="auto"
          spaceBetween={16}
          slidesOffsetBefore={16}
          slidesOffsetAfter={16}
        >
          {products.slice(0, 6).map((product) => (
            <SwiperSlide key={product.id} className="!w-[357px]">
              <TrendingCard {...product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* 2. Tablet: Original vertical stack design, exactly 4 products */}
      <div className="hidden sm:flex lg:hidden flex-col gap-6 items-center w-full">
        {products.slice(0, 4).map((product) => (
          <TrendingCard key={product.id} {...product} />
        ))}
      </div>

      {/* 3. Desktop: 1 single line (Swiper) with max 6 products */}
      <div className="hidden lg:block w-full overflow-hidden">
        <Swiper
          slidesPerView="auto"
          spaceBetween={24}
          className="w-full"
          wrapperClass="!flex !flex-nowrap"
        >
          {products.slice(0, 6).map((product) => (
            <SwiperSlide key={product.id} className="!w-[380px] !shrink-0">
              <TrendingCard {...product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
