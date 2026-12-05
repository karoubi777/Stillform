import { Link } from "react-router-dom";
import {
  CATEGORY_MENUS,
  buildCatalogUrl,
  getMegaMenuItemUrl,
  type CategoryName,
} from "../../data/header";

type MegaMenuProps = {
  activeCategory: CategoryName | null;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onSelectLink: () => void;
};

export default function MegaMenu({
  activeCategory,
  onMouseEnter,
  onMouseLeave,
  onSelectLink,
}: MegaMenuProps) {
  if (!activeCategory) return null;

  const menuConfig = CATEGORY_MENUS[activeCategory];
  if (!menuConfig) return null;

  const banners = menuConfig.promoBanners ?? [];

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute left-1/2 -translate-x-1/2 top-full z-50 mt-0.5 w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] lg:w-[calc(100%-5rem)] max-w-[1200px] bg-white rounded-xl shadow-2xl border border-gray-100 p-8 transition-all animate-in fade-in slide-in-from-top-1 duration-200"
    >
      <div className="flex gap-8 justify-between items-start">
        {/* Left: Category Link Columns */}
        <div
          className={`grid gap-x-8 gap-y-6 flex-1 ${
            menuConfig.columns.length <= 2
              ? "grid-cols-2"
              : "grid-cols-2 md:grid-cols-4"
          }`}
        >
          {menuConfig.columns.map((col, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-6">
              {col.map((section) => (
                <div key={section.title} className="flex flex-col gap-2.5">
                  <Link
                    to={buildCatalogUrl(activeCategory, {
                      sectionCategory: section.categoryParam,
                      sectionSpecial: section.specialParam,
                    })}
                    onClick={onSelectLink}
                    className="text-xs font-bold tracking-wider text-gray-900 uppercase hover:text-selected transition-colors"
                  >
                    {section.title}
                  </Link>
                  <ul className="flex flex-col gap-1.5">
                    {section.items.map((item) => (
                      <li key={item}>
                        <Link
                          to={getMegaMenuItemUrl(activeCategory, section, item)}
                          onClick={onSelectLink}
                          className="text-[12px] text-gray-500 hover:text-selected hover:underline transition-colors block"
                        >
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Right: Clickable Promo Banners */}
        {banners.length > 0 && (
          <div
            className={`hidden lg:grid gap-3 shrink-0 ${
              banners.length > 2
                ? "grid-cols-2 w-[480px]"
                : "grid-cols-1 w-[280px]"
            }`}
          >
            {banners.map((banner) => (
              <Link
                key={banner.id}
                to={banner.to}
                onClick={onSelectLink}
                style={{ backgroundColor: banner.bgColor }}
                className="group flex items-center justify-between h-[118px] rounded-xl overflow-hidden text-white shadow-sm hover:shadow-md transition dark:brightness-90"
              >
                <div className="p-3.5 w-[58%] flex flex-col justify-between h-full text-left">
                  <div>
                    <h4 className="text-xs font-bold leading-snug !text-white line-clamp-2">
                      {banner.title}
                    </h4>
                    <p className="text-[10px] text-white/85 mt-1 line-clamp-2">
                      {banner.subtitle}
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold underline underline-offset-2 text-white">
                    Explore &rarr;
                  </span>
                </div>

                <div className="w-[42%] h-full overflow-hidden">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
