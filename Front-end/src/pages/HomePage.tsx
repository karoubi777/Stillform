import FlashSales from "../components/home/FlashSales";
import TrendingMustHave from "../components/home/TrendingMustHave";
import Top100 from "../components/home/TopProduct";
import PromoBanner from "../components/shared/PromoBanner";
import Homehero from "../components/home/Homehero";
import HeroTabletDesktop from "../components/home/HeroTabletDesktop";
import MagSafeBanner from "../components/home/MagSafeBanner";
import Spinner from "../components/shared/Spinner";
import { PROMO_BANNERS } from "../data/home/promoBanners";
import {
  useFlashSaleProductsQuery,
  useTrendingProductsQuery,
  useTop100ProductsQuery,
} from "../hooks/queries/useProductQueries";
import { mockMagSafeSlides } from "../data/mockProducts";

export default function HomePage() {
  const { data: flashSaleProducts = [], isPending: loadingFlash } =
    useFlashSaleProductsQuery();
  const { data: trendingProducts = [], isPending: loadingTrending } =
    useTrendingProductsQuery();
  const { data: top100Products = [], isPending: loadingTop100 } =
    useTop100ProductsQuery();

  return (
    <main className="w-full bg-white flex flex-col gap-8 pb-16">
      <HeroTabletDesktop />
      <Homehero />

      {loadingFlash ? (
        <Spinner size="md" label="Loading flash sales..." />
      ) : (
        <FlashSales products={flashSaleProducts} />
      )}

      {loadingTrending ? (
        <Spinner size="md" label="Loading trending products..." />
      ) : (
        <TrendingMustHave products={trendingProducts} />
      )}

      {loadingTop100 ? (
        <Spinner size="md" label="Loading Top 100..." />
      ) : (
        <Top100 products={top100Products} />
      )}

      <PromoBanner first={PROMO_BANNERS[0]} second={PROMO_BANNERS[1]} />
      <MagSafeBanner slides={mockMagSafeSlides} />
      <PromoBanner first={PROMO_BANNERS[2]} second={PROMO_BANNERS[3]} />
    </main>
  );
}
