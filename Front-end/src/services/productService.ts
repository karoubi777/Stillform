// src/services/productService.ts
import { COUNTRIES } from "../data/locations";
import { PAYMENT_METHODS, SHIPPING_METHODS } from "../data/checkoutMethods";

import type {
  CountryOption,
  PaymentMethod,
  Product,
  ProductDetails,
  ProductReview,
  ProductSizing,
  ShippingMethod,
  FlashSaleProduct,
  TrendingProduct,
} from "../types/product";

// ========================================================
// 1. SIZING CONFIGURATIONS
// ========================================================
export const clothingSizing: ProductSizing = {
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
    note: "Illustrative measurements for mock data only.",
  },
};

export const bagSizing: ProductSizing = {
  type: "one-size",
  label: "Size",
};

export const shoeSizing: ProductSizing = {
  type: "shoe",
  label: "EU Size",
  system: "EU",
  guide: {
    title: "Shoe size guide",
    unit: "cm",
    columns: ["Foot length"],
    rows: [
      { size: "38", measurements: [24] },
      { size: "39", measurements: [24.5] },
      { size: "40", measurements: [25] },
      { size: "41", measurements: [25.5] },
    ],
  },
};

// ========================================================
// 2. THE MASTER PRODUCT DATABASE
// ========================================================
export const MASTER_PRODUCTS: (Product & { endTime?: string })[] = [
  // --- CATALOG ITEMS (301 - 312) ---
  {
    id: 301,
    brand: "Mango",
    name: "Kimono & Caftan - Black - Casual",
    category: "CLOTHES",
    specialCategories: ["Summer Offer", "Special Offer", "Trending"],
    model: "Short",
    style: "Casual",
    description:
      "Short dress with plunging V-neckline and tie detail. Wide sleeves.",
    image: "/images/general-products/photo.png",
    price: 215,
    originalPrice: 228,
    rating: 5,
    reviews: 289,
    reviewCount: 289,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3011,
        color: { id: 2, name: "Black", hex: "#1F2937" },
        size: "M",
        stock: 8,
        images: [
          "/images/general-products/photo.png",
          "/images/homepage/top100/photo-1.png",
        ],
      },
      {
        id: 3012,
        color: { id: 8, name: "Blue", hex: "#3B82F6" },
        size: "L",
        stock: 5,
        images: ["/images/general-products/photo.png"],
      },
    ],
  },
  {
    id: 302,
    brand: "Uniqlo",
    name: "Midi atlas Slim fit - bohemian",
    category: "CLOTHES",
    specialCategories: ["Special Offer"],
    model: "Mid-length",
    style: "Bohemian",
    image: "/images/general-products/photo1.png",
    price: 125,
    originalPrice: 156,
    rating: 4,
    reviews: 86,
    reviewCount: 86,
    gender: "Men",
    sizing: clothingSizing,
    variants: [
      {
        id: 3021,
        color: { id: 8, name: "Blue", hex: "#3B82F6" },
        size: "M",
        stock: 10,
        images: ["/images/general-products/photo1.png"],
      },
    ],
  },
  {
    id: 303,
    brand: "Zara",
    name: "Kimono & Caftan - Black - Bohemian",
    category: "CLOTHES",
    specialCategories: ["Summer Offer", "Trending"],
    model: "Regular Fit",
    style: "Bohemian",
    image: "/images/general-products/photo2.png",
    price: 398,
    originalPrice: 412,
    rating: 5,
    reviews: 526,
    reviewCount: 526,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3031,
        color: { id: 1, name: "Black", hex: "#1F2937" },
        size: "L",
        stock: 6,
        images: ["/images/general-products/photo2.png"],
      },
    ],
  },
  {
    id: 304,
    brand: "Ralph Lauren",
    name: "Blouse - Minimalist",
    category: "CLOTHES",
    specialCategories: ["Special Offer"],
    model: "Regular Fit",
    style: "Minimalist",
    image: "/images/general-products/photo3.png",
    price: 68,
    originalPrice: 89,
    rating: 3.5,
    reviews: 56,
    reviewCount: 56,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3041,
        color: { id: 12, name: "Green", hex: "#22C55E" },
        size: "M",
        stock: 9,
        images: ["/images/general-products/photo3.png"],
      },
    ],
  },
  {
    id: 325,
    brand: "Gucci",
    name: "Bikini & seaside - Casual",
    category: "CLOTHES",
    specialCategories: ["Summer Offer", "Flash Sale"],
    model: "Party Dresses",
    style: "Casual",
    image: "/images/general-products/photo4.png",
    price: 300,
    originalPrice: 365,
    rating: 5,
    reviews: 150,
    reviewCount: 150,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3051,
        color: { id: 12, name: "Yellow", hex: "#c59f22" },
        size: "S",
        stock: 3,
        images: ["/images/general-products/photo4.png"],
      },
    ],
  },
  {
    id: 315,
    brand: "Gucci",
    name: "Bikini & seaside - Casual",
    category: "CLOTHES",
    specialCategories: ["Summer Offer", "Flash Sale"],
    model: "Party Dresses",
    style: "Casual",
    image: "/images/general-products/photo4.png",
    price: 300,
    originalPrice: 365,
    rating: 5,
    reviews: 150,
    reviewCount: 150,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3051,
        color: { id: 12, name: "Yellow", hex: "#c59f22" },
        size: "S",
        stock: 3,
        images: ["/images/general-products/photo4.png"],
      },
    ],
  },
  {
    id: 333,
    brand: "Gucci",
    name: "Bikini & seaside - Casual",
    category: "CLOTHES",
    specialCategories: ["Summer Offer", "Flash Sale"],
    model: "Party Dresses",
    style: "Casual",
    image: "/images/general-products/photo4.png",
    price: 300,
    originalPrice: 365,
    rating: 5,
    reviews: 150,
    reviewCount: 150,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3051,
        color: { id: 12, name: "Yellow", hex: "#c59f22" },
        size: "S",
        stock: 3,
        images: ["/images/general-products/photo4.png"],
      },
    ],
  },
  {
    id: 305,
    brand: "Gucci",
    name: "Bikini & seaside - Casual",
    category: "CLOTHES",
    specialCategories: ["Summer Offer", "Flash Sale"],
    model: "Party Dresses",
    style: "Casual",
    image: "/images/general-products/photo4.png",
    price: 300,
    originalPrice: 365,
    rating: 5,
    reviews: 150,
    reviewCount: 150,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3051,
        color: { id: 12, name: "Yellow", hex: "#c59f22" },
        size: "S",
        stock: 3,
        images: ["/images/general-products/photo4.png"],
      },
    ],
  },
  {
    id: 306,
    brand: "Rachel Pally",
    name: "Dress - Beige - Shift - Casual",
    category: "CLOTHES",
    specialCategories: ["Special Offer"],
    model: "Party Dresses",
    style: "Casual",
    image: "/images/general-products/photo5.png",
    price: 450,
    originalPrice: 520,
    rating: 5,
    reviews: 200,
    reviewCount: 200,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3061,
        color: { id: 7, name: "Pink", hex: "#EC4899" },
        size: "M",
        stock: 7,
        images: ["/images/general-products/photo5.png"],
      },
    ],
  },
  {
    id: 307,
    brand: "Calvin Klein",
    name: "Shirt-oversize - Minimalist",
    category: "CLOTHES",
    specialCategories: ["Summer Offer"],
    model: "Regular Fit",
    style: "Minimalist",
    image: "/images/general-products/photo6.png",
    price: 259,
    originalPrice: 356,
    rating: 4.5,
    reviews: 300,
    reviewCount: 300,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3071,
        color: { id: 11, name: "White", hex: "#FFFFFF" },
        size: "L",
        stock: 11,
        images: ["/images/general-products/photo6.png"],
      },
    ],
  },
  {
    id: 308,
    brand: "Zara",
    name: "Sweater - Black & White - Minimalist",
    category: "CLOTHES",
    specialCategories: ["Winter Collection"],
    model: "Sweater",
    style: "Minimalist",
    image: "/images/general-products/photo7.png",
    price: 420,
    originalPrice: 438,
    rating: 5,
    reviews: 120,
    reviewCount: 120,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3081,
        color: { id: 13, name: "Beige", hex: "#F5E6D3" },
        size: "XL",
        stock: 4,
        images: ["/images/general-products/photo7.png"],
      },
    ],
  },
  {
    id: 309,
    brand: "Uniqlo",
    name: "Sweater - Casual",
    category: "CLOTHES",
    specialCategories: ["Special Offer"],
    model: "Sweater",
    style: "Casual",
    image: "/images/general-products/photo2.png",
    price: 228,
    originalPrice: 285,
    rating: 4.5,
    reviews: 289,
    reviewCount: 289,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3091,
        color: { id: 1, name: "Red", hex: "#EF4444" },
        size: "M",
        stock: 6,
        images: ["/images/general-products/photo2.png"],
      },
    ],
  },
  {
    id: 310,
    brand: "Mango",
    name: "Breezy Cotton Sun Dress",
    category: "CLOTHES",
    specialCategories: ["Summer Offer", "Special Offer"],
    model: "Short",
    style: "Casual",
    image: "/images/general-products/photo.png",
    price: 89,
    originalPrice: 140,
    rating: 5,
    reviews: 42,
    reviewCount: 42,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3101,
        color: { id: 2, name: "Orange", hex: "#FB923C" },
        size: "S",
        stock: 12,
        images: ["/images/general-products/photo.png"],
      },
    ],
  },
  {
    id: 311,
    brand: "Zara",
    name: "Tailored Linen Blazer",
    category: "CLOTHES",
    specialCategories: ["Special Offer"],
    model: "Regular Fit",
    style: "Business casual",
    image: "/images/general-products/photo3.png",
    price: 180,
    originalPrice: 240,
    rating: 4.8,
    reviews: 65,
    reviewCount: 65,
    gender: "Men",
    sizing: clothingSizing,
    variants: [
      {
        id: 3111,
        color: { id: 13, name: "Beige", hex: "#F5E6D3" },
        size: "L",
        stock: 7,
        images: ["/images/general-products/photo3.png"],
      },
    ],
  },
  {
    id: 312,
    brand: "Gucci",
    name: "Silk Resort Pareo",
    category: "CLOTHES",
    specialCategories: ["Summer Offer"],
    model: "Mid-length",
    style: "Bohemian",
    image: "/images/general-products/photo5.png",
    price: 320,
    originalPrice: 450,
    rating: 5,
    reviews: 98,
    reviewCount: 98,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 3121,
        color: { id: 8, name: "Blue", hex: "#3B82F6" },
        size: "One Size",
        stock: 5,
        images: ["/images/general-products/photo5.png"],
      },
    ],
  },

  // --- TOP 100 ITEMS (101 - 104) ---
  {
    id: 101,
    brand: "Mango",
    name: "Kimono & Collar - Black - Regular fit",
    category: "CLOTHES",
    specialCategories: ["Top 100", "Special Offer", "Summer Offer"],
    image: "/images/homepage/top100/photo-1.png",
    price: 218,
    originalPrice: 290,
    rating: 5,
    reviews: 289,
    reviewCount: 4,
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 1011,
        color: { id: 2, name: "Black", hex: "#1F2937" },
        size: "M",
        stock: 6,
        images: ["/images/homepage/top100/photo-1.png"],
      },
    ],
  },
  {
    id: 102,
    brand: "Zara",
    name: "Midi slip- Daily fit",
    category: "CLOTHES",
    specialCategories: ["Top 100", "Special Offer"],
    image: "/images/homepage/top100/photo-2.png",
    price: 95,
    originalPrice: 145,
    rating: 5,
    reviews: 523,
    reviewCount: 3,
    gender: "Women",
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
    category: "CLOTHES",
    specialCategories: ["Top 100", "Special Offer"],
    image: "/images/homepage/top100/photo-3.png",
    price: 125,
    originalPrice: 156,
    rating: 5,
    reviews: 106,
    reviewCount: 0,
    gender: "Women",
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
    category: "CLOTHES",
    specialCategories: ["Top 100", "Summer Offer"],
    image: "/images/homepage/top100/photo-4.png",
    price: 365,
    originalPrice: 487,
    rating: 5,
    reviews: 121,
    reviewCount: 0,
    gender: "Women",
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

  // --- FLASH SALES (1 - 4) ---
  {
    id: 1,
    brand: "Tonny Black",
    name: "Shoulder bag-White-Plain",
    category: "Shoe & Bag",
    specialCategories: ["Flash Sale", "Special Offer"],
    image: "/images/homepage/flash-sales/bag.jpg",
    price: 69.99,
    originalPrice: 129.99,
    rating: 4,
    reviews: 54,
    reviewCount: 54,
    gender: "Women",
    sizing: bagSizing,
    endTime: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
    variants: [
      {
        id: 11,
        color: { id: 5, name: "White", hex: "#F9FAFB" },
        size: "One Size",
        stock: 10,
        images: ["/images/homepage/flash-sales/bag.jpg"],
      },
    ],
  },
  {
    id: 2,
    brand: "Reebok",
    name: "Women's Powder sneakers",
    category: "Shoe & Bag",
    specialCategories: ["Flash Sale", "Special Offer", "Trending"],
    image: "/images/homepage/flash-sales/shoe.png",
    price: 112.02,
    originalPrice: 129.99,
    rating: 4,
    reviews: 54,
    reviewCount: 54,
    gender: "Women",
    sizing: shoeSizing,
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    variants: [
      {
        id: 21,
        color: { id: 6, name: "Beige", hex: "#E5D3B3" },
        size: "38",
        stock: 7,
        images: ["/images/homepage/flash-sales/shoe.png"],
      },
    ],
  },
  {
    id: 3,
    brand: "Patso",
    name: "Shoulder bag-Pink-Plain",
    category: "Shoe & Bag",
    specialCategories: ["Flash Sale", "Summer Offer"],
    image: "/images/homepage/flash-sales/bag-2.jpg",
    price: 69.99,
    originalPrice: 129.99,
    rating: 4,
    reviews: 54,
    reviewCount: 54,
    gender: "Women",
    sizing: bagSizing,
    endTime: new Date(
      Date.now() + 2 * 60 * 60 * 1000 + 14 * 60 * 1000,
    ).toISOString(),
    variants: [
      {
        id: 31,
        color: { id: 7, name: "Pink", hex: "#F472B6" },
        size: "One Size",
        stock: 5,
        images: ["/images/homepage/flash-sales/bag-2.jpg"],
      },
    ],
  },
  {
    id: 4,
    brand: "Sketchers",
    name: "Sport-shoe D'LIT",
    category: "Shoe & Bag",
    specialCategories: ["Flash Sale", "Trending"],
    image: "/images/homepage/flash-sales/shoe2.jpg",
    price: 80.2,
    originalPrice: 129.99,
    rating: 4,
    reviews: 54,
    reviewCount: 54,
    gender: "Women",
    sizing: shoeSizing,
    endTime: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(),
    variants: [
      {
        id: 41,
        color: { id: 2, name: "Black", hex: "#1F2937" },
        size: "39",
        stock: 12,
        images: ["/images/homepage/flash-sales/shoe2.jpg"],
      },
    ],
  },

  // --- RECOMMENDED ITEMS (201 - 205) ---
  {
    id: 201,
    brand: "Zara",
    name: "SHORT PRINTED DRESS - Resort Blue",
    category: "CLOTHES",
    specialCategories: ["Recommended", "Summer Offer"],
    price: 69.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviews: 32,
    reviewCount: 12,
    image: "/images/cart/recommended-1.png",
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 2011,
        color: { id: 8, name: "Blue", hex: "#2563EB" },
        size: "S",
        stock: 6,
        images: ["/images/cart/recommended-1.png"],
      },
    ],
  },
  {
    id: 202,
    brand: "Zara",
    name: "SHORT PRINTED DRESS - Classic Navy",
    category: "CLOTHES",
    specialCategories: ["Recommended", "Special Offer"],
    price: 69.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviews: 28,
    reviewCount: 9,
    image: "/images/cart/recommended-2.png",
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 2021,
        color: { id: 9, name: "Navy", hex: "#1E3A8A" },
        size: "M",
        stock: 5,
        images: ["/images/cart/recommended-2.png"],
      },
    ],
  },
  {
    id: 203,
    brand: "Zara",
    name: "SHORT PRINTED DRESS - Petal Pink",
    category: "CLOTHES",
    specialCategories: ["Recommended", "Summer Offer"],
    price: 69.99,
    originalPrice: 129.99,
    rating: 4.8,
    reviews: 41,
    reviewCount: 15,
    image: "/images/cart/recommended-3.png",
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 2031,
        color: { id: 7, name: "Pink", hex: "#EC4899" },
        size: "S",
        stock: 9,
        images: ["/images/cart/recommended-3.png"],
      },
    ],
  },
  {
    id: 204,
    brand: "Zara",
    name: "SHORT PRINTED DRESS - Mint Flora",
    category: "CLOTHES",
    specialCategories: ["Recommended", "Special Offer"],
    price: 69.99,
    originalPrice: 129.99,
    rating: 4.3,
    reviews: 19,
    reviewCount: 6,
    image: "/images/cart/recommended-4.png",
    gender: "Women",
    sizing: clothingSizing,
    variants: [
      {
        id: 2041,
        color: { id: 10, name: "Mint", hex: "#34D399" },
        size: "M",
        stock: 4,
        images: ["/images/cart/recommended-4.png"],
      },
    ],
  },
];

// Re-export common arrays so old code doesn't break
export const recommendedProducts: Product[] = MASTER_PRODUCTS.filter((p) =>
  p.specialCategories?.includes("Recommended"),
);
export const mockRelatedProducts: Product[] = MASTER_PRODUCTS.slice(0, 4);

// ========================================================
// 3. PRODUCT DETAILS & REVIEWS STORAGE
// ========================================================
export const mockProductDetails: Record<number, ProductDetails> = {
  301: {
    productId: 301,
    description:
      "Short dress with a plunging V-neckline and tie detail. Wide sleeves falling below the elbow. Contrast bead details. Invisible back zip fastening.",
    specs: [
      "Length | Regular",
      "Pattern | Floral",
      "Size | 38",
      "Fit | Regular fit",
      "Age group | Adult",
      "Leg opening | Wide leg",
      "Sleeve length | Long sleeve",
      "Package contents | 2 pcs",
    ],
    composition:
      "We work with monitoring programmes to ensure compliance with our social, environmental and health and safety standards.",
    outerShell: "90% cotton 10% linen",
    careInstructions: [
      "Machine wash at max. 30°C/86°F with short spin cycle",
      "Iron at a maximum of 110°C/230°F",
      "Do not dry clean",
      "Do not tumble dry",
      "Wash inside out",
      "Wash separately",
    ],
  },
};

export const mockProductReviews: Record<number, ProductReview[]> = {
  301: [
    {
      id: 1,
      title: "Its really amazing",
      author: "Sara macknail",
      rating: 5,
      date: "2025-02-14",
      advantages: "Color, Size",
      disadvantages: "-",
      comment:
        "What sets this brand apart is their ability to create timeless pieces that never go out of style. Sophisticated, elegant, and comfortable.",
      images: ["/images/homepage/top100/photo-1.png"],
      likes: 2,
      dislikes: 1,
      userVote: null,
    },
  ],
};

// ========================================================
// 4. SYNCHRONOUS SELECTORS (FOR HOMEPAGE & CATALOG)
// ========================================================
export function getAllCatalogProducts(): Product[] {
  return MASTER_PRODUCTS;
}

export function getFlashSaleProducts(): FlashSaleProduct[] {
  return MASTER_PRODUCTS.filter((p) =>
    p.specialCategories?.includes("Flash Sale"),
  ).map((p) => ({
    ...p,
    endTime:
      p.endTime || new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
  }));
}

export function getTop100Products(): Product[] {
  return MASTER_PRODUCTS.filter((p) =>
    p.specialCategories?.includes("Top 100"),
  );
}

export function getTrendingProducts(): TrendingProduct[] {
  return MASTER_PRODUCTS.filter((p) =>
    p.specialCategories?.includes("Trending"),
  ).map((p) => ({
    id: p.id,
    title: p.brand + " " + p.name,
    description: p.description || p.style || "Trending fashion item",
    price: p.price,
    image: p.image,
    isNewArrival: p.specialCategories?.includes("Special Offer") ?? false,
  }));
}

export function getProductsBySpecialCategory(specialName: string): Product[] {
  return MASTER_PRODUCTS.filter((product) =>
    product.specialCategories?.some(
      (sc) => sc.toLowerCase() === specialName.toLowerCase(),
    ),
  );
}

// ========================================================
// 5. ASYNC SERVICE FETCHERS (FOR PRODUCT DETAIL & REVIEWS)
// ========================================================
export async function fetchProductById(id: number): Promise<Product | null> {
  // Simulates API fetch: GET /api/products/:id
  return MASTER_PRODUCTS.find((p) => p.id === id) ?? null;
}

export async function fetchProductDetails(
  productId: number,
): Promise<ProductDetails> {
  // Simulates API fetch: GET /api/products/:id/details
  return (
    mockProductDetails[productId] ?? {
      productId,
      description:
        "Premium clothing crafted with careful attention to material quality and comfort.",
      specs: [
        "Fit | Regular",
        "Composition | Natural blends",
        "Season | All Season",
      ],
      composition: "Certified ethical manufacturing standards.",
      outerShell: "100% natural fiber",
      careInstructions: ["Machine wash gentle", "Do not bleach"],
    }
  );
}

export async function fetchProductReviews(
  productId: number,
): Promise<ProductReview[]> {
  // Simulates API fetch: GET /api/products/:id/reviews
  return mockProductReviews[productId] ?? mockProductReviews[301] ?? [];
}

export async function fetchShippingAndPaymentOptions(): Promise<{
  countries: CountryOption[];
  shippingMethods: ShippingMethod[];
  paymentMethods: PaymentMethod[];
}> {
  return {
    countries: COUNTRIES,
    shippingMethods: SHIPPING_METHODS,
    paymentMethods: PAYMENT_METHODS,
  };
}

export async function fetchRelatedProducts(query?: string): Promise<Product[]> {
  void query;
  return mockRelatedProducts;
}

export async function fetchProductsByIds(
  ids: number[],
  extraPool: Product[] = [],
): Promise<Product[]> {
  if (!ids.length) return [];
  const allPool = [...MASTER_PRODUCTS, ...extraPool];
  const byId = new Map(allPool.map((p) => [p.id, p]));
  return ids.map((id) => byId.get(id)).filter((p): p is Product => Boolean(p));
}
