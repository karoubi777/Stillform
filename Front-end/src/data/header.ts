import { PROMO_BANNERS, type PromoBannerItem } from "../data/home/promoBanners";

export const CATEGORIES = [
  "Women",
  "Men",
  "Mother-Child",
  "Accessory",
  "Cosmetics",
  "Shoe & Bag",
  "Sport & Outdoor",
  "Best seller",
  "Special Offer",
] as const;

export type CategoryName = (typeof CATEGORIES)[number];

export type MegaMenuSection = {
  title: string;
  categoryParam?: string;
  specialParam?: string;
  items: string[];
};

export type CategoryMenuConfig = {
  baseParams: {
    gender?: string;
    category?: string;
    sort?: string;
    special?: string;
  };
  promoBanners?: PromoBannerItem[];
  columns: MegaMenuSection[][];
};

const SHARED_SECTIONS = {
  womanShoeBag: {
    title: "SHOE & BAG",
    categoryParam: "Shoe & Bag",
    items: ["Casual Shoes", "Boots", "Sandals", "Slippers"],
  },
  homeTextile: {
    title: "HOME TEXTILE",
    categoryParam: "Home Textile",
    items: ["Bedding", "Pillows", "Handkerchief Towels", "Curtain"],
  },
  cosmeticsHair: {
    title: "COSMETICS",
    categoryParam: "Cosmetics",
    items: [
      "Shampoo and Conditioner",
      "Styling Products",
      "Hair Accessories",
      "Men's Grooming",
    ],
  },
  sportOutdoors: {
    title: "SPORT & OUTDOORS",
    categoryParam: "Sport & Outdoor",
    items: [
      "Team Sports",
      "Water Sports",
      "Outdoor Recreation",
      "Fitness Equipment",
    ],
  },
} satisfies Record<string, MegaMenuSection>;

export const CATEGORY_MENUS: Record<CategoryName, CategoryMenuConfig> = {
  Women: {
    baseParams: { gender: "Women" },
    promoBanners: [PROMO_BANNERS[0], PROMO_BANNERS[3]], // Summer + Best Sellers
    columns: [
      [
        SHARED_SECTIONS.womanShoeBag,
        {
          title: "SPECIAL CAMPAIGNS",
          specialParam: "Summer Offer",
          items: [
            "Never-Ending Summer",
            "Best Lovin Sellers",
            "Flash Sale",
            "Top 100",
          ],
        },
      ],
      [SHARED_SECTIONS.homeTextile, SHARED_SECTIONS.cosmeticsHair],
      [SHARED_SECTIONS.sportOutdoors],
      [
        {
          title: "CLOTHES",
          categoryParam: "Clothes",
          items: [
            "Bottoms",
            "Women's Clothing",
            "T-Shirts and Tops",
            "Dresses",
            "Outerwear",
            "Formal Wear",
            "Casual Wear",
            "Seasonal Collections",
            "Sports Bras",
            "Workout Tops",
          ],
        },
      ],
    ],
  },

  Men: {
    baseParams: { gender: "Men" },
    promoBanners: [PROMO_BANNERS[1], PROMO_BANNERS[2]], // Sport + Special Offer
    columns: [
      [
        {
          title: "SHOE & BAG",
          categoryParam: "Shoe & Bag",
          items: ["Sneakers", "Loafers", "Boots", "Backpacks", "Leather Bags"],
        },
      ],
      [
        {
          title: "GROOMING",
          categoryParam: "Cosmetics",
          items: [
            "Men's Grooming",
            "Beard Care",
            "Fragrances",
            "Shampoo and Conditioner",
          ],
        },
      ],
      [SHARED_SECTIONS.sportOutdoors],
      [
        {
          title: "CLOTHES",
          categoryParam: "Clothes",
          items: [
            "T-Shirts & Polos",
            "Shirts",
            "Jeans & Trousers",
            "Outerwear",
            "Suits & Formal Wear",
            "Casual Wear",
            "Sweaters & Hoodies",
          ],
        },
      ],
    ],
  },

  "Mother-Child": {
    baseParams: { gender: "Kids" },
    promoBanners: [PROMO_BANNERS[0], PROMO_BANNERS[2]],
    columns: [
      [
        {
          title: "BABY & TODDLER",
          categoryParam: "Clothes",
          items: ["Bodysuits", "Sleepwear", "Rompers", "Baby Blankets"],
        },
      ],
      [
        {
          title: "GIRLS & BOYS",
          categoryParam: "Clothes",
          items: ["Dresses", "T-Shirts", "Denim & Pants", "Jackets & Coats"],
        },
      ],
      [
        {
          title: "KIDS SHOE & BAG",
          categoryParam: "Shoe & Bag",
          items: ["School Backpacks", "Sneakers", "Sandals", "Rain Boots"],
        },
      ],
      [SHARED_SECTIONS.homeTextile],
    ],
  },

  Accessory: {
    baseParams: { category: "Accessory" },
    promoBanners: [PROMO_BANNERS[2]],
    columns: [
      [
        {
          title: "JEWELRY & WATCHES",
          items: ["Necklaces", "Earrings", "Bracelets", "Wristwatches"],
        },
      ],
      [
        {
          title: "EYEWEAR",
          items: ["Sunglasses", "Blue-Light Glasses", "Cases & Straps"],
        },
      ],
      [
        {
          title: "SEASONAL",
          items: ["Scarves", "Hats & Caps", "Belts", "Hair Accessories"],
        },
      ],
      [
        {
          title: "SMALL LEATHER GOODS",
          items: ["Wallets", "Card Holders", "Keychains", "Tech Cases"],
        },
      ],
    ],
  },

  Cosmetics: {
    baseParams: { category: "Cosmetics" },
    promoBanners: [PROMO_BANNERS[2]],
    columns: [
      [SHARED_SECTIONS.cosmeticsHair],
      [
        {
          title: "SKINCARE",
          items: ["Moisturizers", "Cleansers", "Serums", "Sunscreen"],
        },
      ],
      [
        {
          title: "MAKEUP",
          items: ["Lipstick", "Foundation", "Mascara", "Eyeshadow Palettes"],
        },
      ],
      [
        {
          title: "FRAGRANCE",
          items: ["Eau de Parfum", "Body Mist", "Gift Sets"],
        },
      ],
    ],
  },

  "Shoe & Bag": {
    baseParams: { category: "Shoe & Bag" },
    promoBanners: [PROMO_BANNERS[1], PROMO_BANNERS[3]],
    columns: [
      [SHARED_SECTIONS.womanShoeBag],
      [
        {
          title: "MEN'S FOOTWEAR",
          items: ["Sneakers", "Dress Shoes", "Loafers", "Running Shoes"],
        },
      ],
      [
        {
          title: "HANDBAGS",
          items: ["Shoulder Bags", "Tote Bags", "Crossbody", "Clutches"],
        },
      ],
      [
        {
          title: "TRAVEL & BACKPACKS",
          items: ["Laptop Backpacks", "Weekend Duffels", "Luggage"],
        },
      ],
    ],
  },

  "Sport & Outdoor": {
    baseParams: { category: "Sport & Outdoor" },
    promoBanners: [PROMO_BANNERS[1]], // The most famous sport brands
    columns: [
      [SHARED_SECTIONS.sportOutdoors],
      [
        {
          title: "ACTIVEWEAR",
          items: ["Sports Bras", "Workout Tops", "Leggings", "Tracksuits"],
        },
      ],
      [
        {
          title: "ATHLETIC FOOTWEAR",
          items: ["Sneakers", "Running Shoes", "Training Sneakers"],
        },
      ],
      [
        {
          title: "CAMPING & GEAR",
          items: ["Yoga Mats", "Water Bottles", "Hiking Packs"],
        },
      ],
    ],
  },

  "Best seller": {
    baseParams: { sort: "popular" },
    promoBanners: [PROMO_BANNERS[3], PROMO_BANNERS[0]], // Best Lovin Sellers + Summer
    columns: [
      [
        {
          title: "TRENDING FASHION",
          specialParam: "Trending",
          items: ["Trending", "Top 100", "Best Lovin Sellers"],
        },
      ],
      [
        {
          title: "TOP BRANDS",
          items: ["Mango", "Zara", "Uniqlo", "Calvin Klein"],
        },
      ],
      [SHARED_SECTIONS.womanShoeBag],
      [SHARED_SECTIONS.cosmeticsHair],
    ],
  },

  "Special Offer": {
    baseParams: { special: "Special Offer" },
    promoBanners: PROMO_BANNERS, // All 4 campaign banners in a 2x2 grid
    columns: [
      [
        {
          title: "FEATURED BANNERS",
          specialParam: "Special Offer",
          items: [
            "Never-Ending Summer",
            "The most famous sport brands",
            "Weekly Flash & Special Offers",
            "Best Lovin Sellers",
          ],
        },
      ],
      [
        {
          title: "DEAL COLLECTIONS",
          specialParam: "Special Offer",
          items: ["Summer Offer", "Flash Sale", "Top 100", "Trending"],
        },
      ],
    ],
  },
};

// Direct URL overrides for banner & special-collection names
const DIRECT_CAMPAIGN_URLS: Record<string, string> = {
  "Never-Ending Summer": "/catalog?special=Summer+Offer",
  "Summer Offer": "/catalog?special=Summer+Offer",
  "The most famous sport brands": "/catalog?category=Sport+%26+Outdoor",
  "Weekly Flash & Special Offers": "/catalog?special=Special+Offer",
  "Special Offer": "/catalog?special=Special+Offer",
  "Best Lovin Sellers": "/catalog?special=Top+100",
  "Top 100": "/catalog?special=Top+100",
  "Flash Sale": "/catalog?special=Flash+Sale",
  Trending: "/catalog?special=Trending",
};

export function buildCatalogUrl(
  categoryName: CategoryName,
  options?: {
    sectionCategory?: string;
    sectionSpecial?: string;
    query?: string;
  },
): string {
  const config = CATEGORY_MENUS[categoryName];
  const params = new URLSearchParams();

  if (config.baseParams.gender) {
    params.set("gender", config.baseParams.gender);
  }
  const cat = options?.sectionCategory ?? config.baseParams.category;
  if (cat) {
    params.set("category", cat);
  }
  const spec = options?.sectionSpecial ?? config.baseParams.special;
  if (spec) {
    params.set("special", spec);
  }
  if (config.baseParams.sort) {
    params.set("sort", config.baseParams.sort);
  }
  if (options?.query) {
    params.set("q", options.query);
  }

  const qs = params.toString();
  return qs ? `/catalog?${qs}` : "/catalog";
}

export function getMegaMenuItemUrl(
  categoryName: CategoryName,
  section: MegaMenuSection,
  item: string,
): string {
  if (DIRECT_CAMPAIGN_URLS[item]) {
    return DIRECT_CAMPAIGN_URLS[item];
  }
  return buildCatalogUrl(categoryName, {
    sectionCategory: section.categoryParam,
    sectionSpecial: section.specialParam,
    query: item,
  });
}
