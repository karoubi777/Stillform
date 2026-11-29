// src/pages/HomePage.tsx
import { useMemo } from "react";
import FlashSales from "../components/home/FlashSales";
import TrendingMustHave from "../components/home/TrendingMustHave";
import Top100 from "../components/home/TopProduct";
import PromoBanner from "../components/home/PromoBanner";
import Homehero from "../components/home/Homehero";
import HeroTabletDesktop from "../components/home/HeroTabletDesktop";
import MagSafeBanner from "../components/home/MagSafeBanner";

// 1. Import unified selectors from your single product service
import {
  getFlashSaleProducts,
  getTrendingProducts,
  getTop100Products,
} from "../services/productService";

// Static mock banners
import { promoBannersMock, mockMagSafeSlides } from "../data/mockProducts";

export default function HomePage() {
  // 2. Derive all homepage product sections dynamically from the master source
  const flashSaleProducts = useMemo(() => getFlashSaleProducts(), []);
  const trendingProducts = useMemo(() => getTrendingProducts(), []);
  const top100Products = useMemo(() => getTop100Products(), []);

  return (
    <main className="w-full bg-white flex flex-col gap-8 pb-16">
      <HeroTabletDesktop />
      <Homehero />

      {/* Dynamic Flash Sales (Tagged with 'Flash Sale') */}
      <FlashSales products={flashSaleProducts} />

      {/* Dynamic Trending (Tagged with 'Trending') */}
      <TrendingMustHave products={trendingProducts} />

      {/* Dynamic Top 100 (Tagged with 'Top 100') */}
      <Top100 products={top100Products} />

      {/* Promo Banners */}
      <PromoBanner {...promoBannersMock.sectionOne} />
      <MagSafeBanner slides={mockMagSafeSlides} />
      <PromoBanner {...promoBannersMock.sectionTwo} />
    </main>
  );
}
