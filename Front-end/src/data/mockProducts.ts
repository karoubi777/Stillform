import type {
  Product,
  ProductSizing,
  PromoBannerData,
  MagSafeSlide,
} from "../types/product";

// Shared sizing configurations

const clothingSizing: ProductSizing = {
  type: "alpha",
  label: "Size",
  guide: {
    title: "Clothing size guide",
    unit: "cm",
    columns: ["Chest", "Waist", "Hip", "Length"],
    rows: [
      { size: "XS", measurements: [82, 64, 90, 60] },
      { size: "S", measurements: [86, 68, 94, 61] },
      { size: "M", measurements: [90, 72, 98, 62] },
      { size: "L", measurements: [96, 78, 104, 63] },
      { size: "XL", measurements: [102, 84, 110, 64] },
    ],
    note: "Measurements are illustrative mock data. Check the actual brand size guide before using these values.",
  },
};

export const promoBannersMock: Record<
  "sectionOne" | "sectionTwo",
  PromoBannerData
> = {
  sectionOne: {
    firstImage: "/images/homepage/promo/red.png",
    firstBgColor: "#BF2E3B",
    secondImage: "/images/homepage/promo/blue-dark.png",
    secondBgColor: "#1D5159",
  },
  sectionTwo: {
    firstImage: "/images/homepage/promo/pink.png",
    firstBgColor: "#D11FB5",
    secondImage: "/images/homepage/promo/blue.png",
    secondBgColor: "#0186C4",
  },
};

export const mockTopProducts: Product[] = [
  {
    id: 101,
    brand: "Mango",
    name: "Kimono & Collar - Black - Regular fit",
    image: "/images/homepage/top100/photo-1.png",
    price: 218,
    originalPrice: 290,
    rating: 5,
    reviews: 289,
    reviewCount: 4,
    gender: "Women",
    specialCategories: ["RelatedProducts"],
    sizing: clothingSizing,
    variants: [
      {
        id: 1011,
        color: { id: 1, name: "Red", hex: "#E11D48" },
        size: "M",
        stock: 6,
        images: ["/images/homepage/top100/photo-1.png"],
      },
      {
        id: 1012,
        color: { id: 2, name: "Black", hex: "#1F2937" },
        size: "L",
        stock: 4,
        images: ["/images/homepage/top100/photo-1.png"],
      },
    ],
  },
  {
    id: 102,
    brand: "Zara",
    name: "Midi slip- Daily fit",
    image: "/images/homepage/top100/photo-2.png",
    price: 95,
    originalPrice: 145,
    rating: 5,
    reviews: 523,
    reviewCount: 3,
    gender: "Women",
    specialCategories: ["RelatedProducts"],
    sizing: clothingSizing,
    variants: [
      {
        id: 1021,
        color: { id: 1, name: "Red", hex: "#E11D48" },
        size: "S",
        stock: 8,
        images: ["/images/homepage/top100/photo-2.png"],
      },
    ],
  },
  {
    id: 103,
    brand: "Uniqlo",
    name: "Midi skirt Slim fit - Bohemian",
    image: "/images/homepage/top100/photo-3.png",
    price: 125,
    originalPrice: 156,
    rating: 5,
    reviews: 106,
    reviewCount: 0,
    gender: "Women",
    specialCategories: ["RelatedProducts"],
    sizing: clothingSizing,
    variants: [
      {
        id: 1031,
        color: { id: 3, name: "Sky Blue", hex: "#60A5FA" },
        size: "M",
        stock: 5,
        images: ["/images/homepage/top100/photo-3.png"],
      },
    ],
  },
  {
    id: 104,
    brand: "Mango dress",
    name: "Kimono & Collar - Colorful - Night skirt fit",
    image: "/images/homepage/top100/photo-4.png",
    price: 365,
    originalPrice: 487,
    rating: 5,
    reviews: 121,
    reviewCount: 0,
    gender: "Women",
    specialCategories: ["RelatedProducts"],
    sizing: clothingSizing,
    variants: [
      {
        id: 1041,
        color: { id: 4, name: "Mustard", hex: "#D4C257" },
        size: "L",
        stock: 3,
        images: ["/images/homepage/top100/photo-4.png"],
      },
    ],
  },
];

export const mockMagSafeSlides: MagSafeSlide[] = [
  {
    id: 1,
    title: "MAGSAFE",
    description:
      "Snap on a magnetic case, wallet, or both. And get faster wireless charging.",
    image: "/images/homepage/Iphone.png",
  },
  {
    id: 2,
    title: "AIRTAG",
    description:
      "Lose your knack for losing things. Attach one to your keys, slip another in your backpack.",
    image: "/images/homepage/Iphone.png",
  },
];
