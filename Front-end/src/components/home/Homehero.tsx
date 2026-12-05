import { Link } from "react-router-dom";
import { PROMO_BANNERS } from "../../data/home/promoBanners";

export default function Homehero() {
  return (
    <section className="flex flex-col gap-3 w-full max-w-[480px] mx-auto px-3 py-2 sm:hidden">
      {PROMO_BANNERS.map((banner) => (
        <div
          key={banner.id}
          style={{ backgroundColor: banner.bgColor }}
          className="grid grid-cols-2 w-full overflow-hidden rounded-xs dark:brightness-90"
        >
          <div className="flex flex-col justify-between p-5 text-white">
            <div className="flex flex-col gap-2">
              <h2 className="text-xl font-bold leading-tight tracking-tight !text-white">
                {banner.title}
              </h2>
              <p className="text-xs text-white/90 leading-snug">
                {banner.subtitle}
              </p>
            </div>

            <Link
              to={banner.to}
              className="text-xs font-medium underline underline-offset-4 text-white hover:opacity-80 transition-opacity mt-4 inline-block"
            >
              Explore all category
            </Link>
          </div>

          <Link
            to={banner.to}
            className="relative h-full min-h-[190px] w-full block overflow-hidden"
          >
            <img
              src={banner.mobileImage || banner.image}
              alt={banner.title}
              className="h-full w-full object-cover object-top"
            />
          </Link>
        </div>
      ))}
    </section>
  );
}
