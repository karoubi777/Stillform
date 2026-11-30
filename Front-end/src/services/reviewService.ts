import { mockProductReviews } from "../data/mockReviews";
import type { ProductReview } from "../types/product";

const simulateLatency = (ms = 200) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchProductReviews(
  productId: number,
): Promise<ProductReview[]> {
  await simulateLatency();
  // Backend replacement: return (await fetch(`/api/products/${productId}/reviews`)).json();
  return mockProductReviews[productId] ?? mockProductReviews[301] ?? [];
}

export async function submitProductReview(
  productId: number,
  newRev: Omit<
    ProductReview,
    "id" | "date" | "likes" | "dislikes" | "userVote"
  >,
): Promise<ProductReview> {
  await simulateLatency(200);
  // Backend replacement: POST /api/products/${productId}/reviews
  return {
    ...newRev,
    id: Date.now(),
    productId,
    date: new Date().toISOString().split("T")[0],
    likes: 0,
    dislikes: 0,
    userVote: null,
  };
}

export async function voteProductReview(
  reviewId: number,
  vote: "like" | "dislike",
): Promise<{ reviewId: number; vote: "like" | "dislike" }> {
  await simulateLatency(100);
  // Backend replacement: POST /api/reviews/${reviewId}/vote
  return { reviewId, vote };
}
