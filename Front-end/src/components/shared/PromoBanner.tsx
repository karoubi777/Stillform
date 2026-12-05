import { Link } from "react-router-dom";
import type { PromoBannerItem } from "../../data/home/promoBanners";

type PromoBannerProps = {
  first: PromoBannerItem;
  second: PromoBannerItem;
};

function BannerCard({ banner }: { banner: PromoBannerItem }) {
  return (
    <article
      className="
        flex w-full overflow-hidden rounded-xs
        aspect-[396/167] lg:aspect-[620/437]
        max-w-[396px] lg:max-w-[620px]
        justify-self-center dark:brightness-90
      "
    >
      {/* Left: Text Content */}
      <div
        style={{ backgroundColor: banner.bgColor }}
        className="w-1/2 h-full flex flex-col justify-between text-white p-3 md:p-6 lg:p-10"
      >
        <div className="flex flex-col gap-1 md:gap-2 lg:gap-3">
          <h3 className="font-bold text-xs sm:text-base md:text-xl lg:text-3xl leading-tight tracking-tight !text-white">
            {banner.title}
          </h3>
          <p className="text-[9px] sm:text-xs md:text-sm lg:text-base text-white/90 leading-tight">
            {banner.subtitle}
          </p>
        </div>

        <Link
          to={banner.to}
          className="
            inline-block text-[9px] sm:text-xs md:text-sm font-medium
            underline underline-offset-2 lg:underline-offset-4
            text-white hover:opacity-80 transition-opacity mt-1
          "
        >
          Explore all category
        </Link>
      </div>

      {/* Right: Image */}
      <Link
        to={banner.to}
        className="w-1/2 h-full bg-gray-50 overflow-hidden block"
      >
        <img
          src={banner.image}
          alt={banner.title}
          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
        />
      </Link>
    </article>
  );
}

export default function PromoBanner({ first, second }: PromoBannerProps) {
  return (
    <section className="hidden sm:grid grid-cols-2 gap-4 lg:gap-8 w-full max-w-[1440px] mx-auto py-6 px-4 lg:px-[8.5%]">
      <BannerCard banner={first} />
      <BannerCard banner={second} />
    </section>
  );
}
