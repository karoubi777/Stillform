import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchAllCatalogProducts,
  fetchProductById,
  fetchProductsByIds,
  fetchProductDetails,
  fetchRecommendedProducts,
  fetchRelatedProducts,
  fetchFlashSaleProducts,
  fetchTop100Products,
  fetchTrendingProducts,
} from "../../services/productService";
import {
  fetchProductReviews,
  submitProductReview,
  voteProductReview,
} from "../../services/reviewService";
import { fetchShippingAndPaymentOptions } from "../../services/checkoutService";
import type { Product, ProductReview } from "../../types/product";

export function useCatalogProductsQuery() {
  return useQuery({
    queryKey: ["products", "catalog"],
    queryFn: fetchAllCatalogProducts,
  });
}

export function useProductQuery(id: number, initialProduct?: Product) {
  return useQuery({
    queryKey: ["products", "detail", id],
    queryFn: () => fetchProductById(id),
    enabled: !Number.isNaN(id) && id > 0,
    initialData: initialProduct,
  });
}

export function useProductsByIdsQuery(ids: number[]) {
  return useQuery({
    queryKey: ["products", "by-ids", ids.join(",")],
    queryFn: () => fetchProductsByIds(ids),
    enabled: ids.length > 0,
  });
}

export function useProductDetailsQuery(productId: number, enabled = true) {
  return useQuery({
    queryKey: ["products", "specs", productId],
    queryFn: () => fetchProductDetails(productId),
    enabled: enabled && !Number.isNaN(productId) && productId > 0,
  });
}

export function useProductReviewsQuery(productId: number, enabled = true) {
  return useQuery({
    queryKey: ["products", "reviews", productId],
    queryFn: () => fetchProductReviews(productId),
    enabled: enabled && !Number.isNaN(productId) && productId > 0,
  });
}

export function useSubmitReviewMutation(productId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      newRev: Omit<
        ProductReview,
        "id" | "date" | "likes" | "dislikes" | "userVote"
      >,
    ) => submitProductReview(productId, newRev),
    onSuccess: (createdReview) => {
      queryClient.setQueryData<ProductReview[]>(
        ["products", "reviews", productId],
        (prev = []) => [createdReview, ...prev],
      );
    },
  });
}

export function useVoteReviewMutation(productId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      reviewId,
      vote,
    }: {
      reviewId: number;
      vote: "like" | "dislike";
    }) => voteProductReview(reviewId, vote),
    onSuccess: ({ reviewId, vote }) => {
      queryClient.setQueryData<ProductReview[]>(
        ["products", "reviews", productId],
        (prev = []) =>
          prev.map((rev) => {
            if (rev.id !== reviewId) return rev;
            const isSame = rev.userVote === vote;
            let likes = rev.likes;
            let dislikes = rev.dislikes;

            if (rev.userVote === "like") likes -= 1;
            if (rev.userVote === "dislike") dislikes -= 1;
            if (!isSame) {
              if (vote === "like") likes += 1;
              if (vote === "dislike") dislikes += 1;
            }

            return { ...rev, likes, dislikes, userVote: isSame ? null : vote };
          }),
      );
    },
  });
}

export function useShippingPaymentOptionsQuery(enabled = true) {
  return useQuery({
    queryKey: ["checkout", "shipping-payment-options"],
    queryFn: fetchShippingAndPaymentOptions,
    enabled,
  });
}

export function useRecommendedProductsQuery() {
  return useQuery({
    queryKey: ["products", "recommended"],
    queryFn: fetchRecommendedProducts,
  });
}

export function useRelatedProductsQuery(query?: string) {
  return useQuery({
    queryKey: ["products", "related", query ?? ""],
    queryFn: () => fetchRelatedProducts(query),
  });
}

export function useFlashSaleProductsQuery() {
  return useQuery({
    queryKey: ["products", "flash-sales"],
    queryFn: fetchFlashSaleProducts,
  });
}

export function useTop100ProductsQuery() {
  return useQuery({
    queryKey: ["products", "top-100"],
    queryFn: fetchTop100Products,
  });
}

export function useTrendingProductsQuery() {
  return useQuery({
    queryKey: ["products", "trending"],
    queryFn: fetchTrendingProducts,
  });
}
