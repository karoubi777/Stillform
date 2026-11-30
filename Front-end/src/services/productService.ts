import { recommendedProducts } from "../data/recommende-products";
import { mockRelatedProducts } from "../data/relatedProduct";
import { MASTER_PRODUCTS, mockProductDetails } from "../data/masterProducts";
import type {
  FlashSaleProduct,
  Product,
  ProductDetails,
  TrendingProduct,
} from "../types/product";

const simulateLatency = (ms = 200) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const ALL_PRODUCTS: Product[] = [
  ...MASTER_PRODUCTS,
  ...recommendedProducts,
  ...mockRelatedProducts,
];

export async function fetchAllCatalogProducts(): Promise<Product[]> {
  await simulateLatency(150);
  // Backend replacement: return (await fetch("/api/products")).json();
  return MASTER_PRODUCTS;
}

export async function fetchProductById(id: number): Promise<Product | null> {
  await simulateLatency(200);
  // Backend replacement: return (await fetch(`/api/products/${id}`)).json();
  return ALL_PRODUCTS.find((p) => p.id === id) ?? null;
}

export async function fetchProductsByIds(ids: number[]): Promise<Product[]> {
  if (!ids.length) return [];
  await simulateLatency(150);
  // Backend replacement: return (await fetch(`/api/products?ids=${ids.join(",")}`)).json();
  const byId = new Map(ALL_PRODUCTS.map((p) => [p.id, p]));
  return ids.map((id) => byId.get(id)).filter((p): p is Product => Boolean(p));
}

export async function fetchProductDetails(
  productId: number,
): Promise<ProductDetails> {
  await simulateLatency(200);
  // Backend replacement: return (await fetch(`/api/products/${productId}/details`)).json();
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

export async function fetchRecommendedProducts(): Promise<Product[]> {
  await simulateLatency(150);
  // Backend replacement: return (await fetch("/api/products/recommended")).json();
  return recommendedProducts;
}

export async function fetchRelatedProducts(query?: string): Promise<Product[]> {
  await simulateLatency(150);
  void query;
  // Backend replacement: return (await fetch(`/api/products/related?q=${encodeURIComponent(query || "")}`)).json();
  return mockRelatedProducts;
}

export async function fetchFlashSaleProducts(): Promise<FlashSaleProduct[]> {
  await simulateLatency(150);
  return MASTER_PRODUCTS.filter((p) =>
    p.specialCategories?.includes("Flash Sale"),
  ).map((p) => ({
    ...p,
    endTime:
      p.endTime || new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
  }));
}

export async function fetchTop100Products(): Promise<Product[]> {
  await simulateLatency(150);
  return MASTER_PRODUCTS.filter((p) =>
    p.specialCategories?.includes("Top 100"),
  );
}

export async function fetchTrendingProducts(): Promise<TrendingProduct[]> {
  await simulateLatency(150);
  return MASTER_PRODUCTS.filter((p) =>
    p.specialCategories?.includes("Trending"),
  ).map((p) => ({
    id: p.id,
    title: `${p.brand} ${p.name}`,
    description: p.description || p.style || "Trending fashion item",
    price: p.price,
    image: p.image,
    isNewArrival: p.specialCategories?.includes("Special Offer") ?? false,
  }));
}

export async function fetchProductsBySpecialCategory(
  specialName: string,
): Promise<Product[]> {
  await simulateLatency(150);
  return MASTER_PRODUCTS.filter((product) =>
    product.specialCategories?.some(
      (sc) => sc.toLowerCase() === specialName.toLowerCase(),
    ),
  );
}
