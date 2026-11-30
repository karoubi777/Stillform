import { useState, useMemo, useEffect } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../hooks/useFavorites";
import { useLocalStorage } from "../hooks/useStorage";
import {
  useProductQuery,
  useProductDetailsQuery,
  useProductReviewsQuery,
  useShippingPaymentOptionsQuery,
  useProductsByIdsQuery,
  useRecommendedProductsQuery,
  useVoteReviewMutation,
  useSubmitReviewMutation,
} from "../hooks/queries/useProductQueries";

import Spinner from "../components/shared/Spinner";
import ProductShelfSwiper from "../components/shared/ProductShelfSwiper";
import ProductGallery from "../components/product-detail/ProductGallery";
import ProductInfoPanel, {
  PurchaseActionsBox,
} from "../components/product-detail/ProductInfoPanel";
import ProductDetailTabs from "../components/product-detail/ProductDetailTabs";
import type {
  CartItemOption,
  CountryOption,
  DetailTab,
  Product,
  ProductReview,
  ProductVariant,
} from "../types/product";

export default function ProductDetailPage() {
  const { addToCart } = useCart();
  const { isFavorite: checkIsFavorite, toggleFavorite } = useFavorites();
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const [recentIds, setRecentIds] = useLocalStorage<number[]>(
    "recently_viewed_ids",
    [],
  );

  const passedProduct = (location.state as { product?: Product } | null)
    ?.product;
  const numericId = Number(id);
  const hasMatchingPassedProduct =
    passedProduct && passedProduct.id === numericId ? passedProduct : undefined;

  // UI Interaction State
  const [activeTab, setActiveTab] = useState<DetailTab>("details");
  const [selectedCountryCode, setSelectedCountryCode] =
    useState<CountryOption["code"]>("US");
  const [quantity, setQuantity] = useState(1);
  const [addInsurance, setAddInsurance] = useState(false);

  // TanStack Queries
  const { data: product = null, isPending: isLoadingProduct } = useProductQuery(
    numericId,
    hasMatchingPassedProduct,
  );
  const { data: details = null, isPending: isLoadingDetails } =
    useProductDetailsQuery(numericId, Boolean(product));
  const { data: reviews = [], isPending: isLoadingReviews } =
    useProductReviewsQuery(
      numericId,
      activeTab === "reviews" && Boolean(product),
    );
  const { data: shippingOptions } = useShippingPaymentOptionsQuery(
    activeTab === "shipping",
  );
  const { data: recommendedProducts = [] } = useRecommendedProductsQuery();

  const recentIdsToLoad = useMemo(
    () =>
      (Array.isArray(recentIds) ? recentIds : []).filter(
        (rid) => rid !== product?.id,
      ),
    [recentIds, product?.id],
  );
  const { data: recentlyViewedProducts = [] } =
    useProductsByIdsQuery(recentIdsToLoad);

  // Mutations
  const voteReviewMutation = useVoteReviewMutation(numericId);
  const submitReviewMutation = useSubmitReviewMutation(numericId);

  // Synchronized Variant & Gallery Image State
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    hasMatchingPassedProduct?.variants[0] ?? null,
  );
  const [activeImage, setActiveImage] = useState<string>(
    hasMatchingPassedProduct?.variants[0]?.images[0] ||
      hasMatchingPassedProduct?.image ||
      "",
  );

  // Reset UI selections when product ID changes or finishes loading
  useEffect(() => {
    setActiveTab("details");
    setQuantity(1);
    if (product) {
      const defaultVariant = product.variants[0] ?? null;
      setSelectedVariant(defaultVariant);
      setActiveImage(defaultVariant?.images[0] || product.image || "");
    } else {
      setSelectedVariant(null);
      setActiveImage("");
    }
  }, [product]);

  // Record viewed product ID into localStorage (max 10; drops oldest)
  useEffect(() => {
    if (!product?.id) return;

    setRecentIds((prev) => {
      const list = Array.isArray(prev) ? prev : [];
      if (list[0] === product.id) return list;
      const withoutDup = list.filter((rid) => rid !== product.id);
      return [product.id, ...withoutDup].slice(0, 10);
    });
  }, [product?.id, setRecentIds]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const imgs = [
      product.image,
      ...product.variants.flatMap((v) => v.images),
    ].filter(Boolean);
    return Array.from(new Set(imgs));
  }, [product]);

  const variantsByImage = useMemo(() => {
    const map = new Map<string, ProductVariant[]>();
    if (!product) return map;
    for (const variant of product.variants) {
      for (const img of variant.images) {
        if (!img) continue;
        const list = map.get(img) ?? [];
        list.push(variant);
        map.set(img, list);
      }
    }
    return map;
  }, [product]);

  function handleSelectVariant(variant: ProductVariant) {
    setSelectedVariant(variant);
    setQuantity((q) => Math.min(q, Math.max(1, variant.stock)));
    if (variant.images[0]) {
      setActiveImage(variant.images[0]);
    }
  }

  function handleSelectGalleryImage(image: string) {
    setActiveImage(image);
    if (!selectedVariant || selectedVariant.images.includes(image)) return;

    const matchingVariants = variantsByImage.get(image);
    if (!matchingVariants || matchingVariants.length === 0) return;

    const sameSizeInStock = matchingVariants.find(
      (v) => v.size === selectedVariant.size && v.stock > 0,
    );
    const anyInStock = matchingVariants.find((v) => v.stock > 0);
    const nextVariant = sameSizeInStock || anyInStock || matchingVariants[0];

    if (nextVariant) {
      setSelectedVariant(nextVariant);
      setQuantity((q) => Math.min(q, Math.max(1, nextVariant.stock)));
    }
  }

  function buildSelectedOptions(): CartItemOption[] {
    if (!addInsurance) return [];
    return [
      {
        id: "item-shipping-insurance",
        type: "insurance",
        label: "Shipping Insurance",
        price: 9,
      },
    ];
  }

  function handleQuantityChange(delta: number) {
    if (!selectedVariant) return;
    setQuantity((prev) =>
      Math.min(selectedVariant.stock, Math.max(1, prev + delta)),
    );
  }

  function handleVoteReview(reviewId: number, vote: "like" | "dislike") {
    voteReviewMutation.mutate({ reviewId, vote });
  }

  function handleSubmitReview(
    newRev: Omit<
      ProductReview,
      "id" | "date" | "likes" | "dislikes" | "userVote"
    >,
  ) {
    submitReviewMutation.mutate(newRev);
  }

  function handleAddToBasket() {
    if (!product || !selectedVariant) return;
    addToCart(product, selectedVariant, quantity, buildSelectedOptions());
  }

  function handleShopNow() {
    if (!product || !selectedVariant) return;
    addToCart(product, selectedVariant, quantity, buildSelectedOptions());
    navigate("/cart");
  }

  if (isLoadingProduct) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[8.5%] py-24">
        <Spinner size="lg" label="Loading product..." />
      </div>
    );
  }

  if (!product || !selectedVariant) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[8.5%] py-16 text-center">
        <p className="text-base font-bold text-gray-900 mb-2">
          Product not found
        </p>
        <Link
          to="/catalog"
          className="text-xs font-semibold text-[#3B72D9] hover:underline"
        >
          Back to catalog
        </Link>
      </div>
    );
  }

  const isFavorite = checkIsFavorite(product.id);

  return (
    <div className="w-full bg-white py-5 sm:py-7 px-4 sm:px-6 lg:px-[8.5%] max-w-[1440px] mx-auto text-left">
      <nav
        aria-label="Breadcrumb"
        className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500 mb-6"
      >
        <Link to="/" className="hover:text-gray-900">
          Homepage
        </Link>
        <span>&rsaquo;</span>
        {product.category && (
          <>
            <Link
              to={`/catalog?category=${encodeURIComponent(product.category)}`}
              className="hover:text-gray-900"
            >
              {product.category}
            </Link>
            <span>&rsaquo;</span>
          </>
        )}
        <span className="text-gray-700 font-medium">{product.brand}</span>
      </nav>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
        <ProductGallery
          images={galleryImages}
          productName={product.name}
          activeImage={activeImage}
          onSelectImage={handleSelectGalleryImage}
          onPreviewImage={setActiveImage}
          isFavorite={isFavorite}
          onToggleFavorite={() => toggleFavorite(product.id)}
        />

        <ProductInfoPanel
          product={product}
          selectedVariant={selectedVariant}
          onSelectVariant={handleSelectVariant}
          quantity={quantity}
          onQuantityChange={handleQuantityChange}
          isFavorite={isFavorite}
          onToggleFavorite={() => toggleFavorite(product.id)}
          addInsurance={addInsurance}
          onToggleInsurance={setAddInsurance}
          onShopNow={handleShopNow}
          onAddToBasket={handleAddToBasket}
        />
      </div>

      <ProductDetailTabs
        product={product}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        details={details}
        isLoadingDetails={isLoadingDetails}
        reviews={reviews}
        isLoadingReviews={isLoadingReviews}
        onVoteReview={handleVoteReview}
        onSubmitReview={handleSubmitReview}
        countries={shippingOptions?.countries ?? []}
        selectedCountryCode={selectedCountryCode}
        onSelectCountry={setSelectedCountryCode}
        shippingMethods={shippingOptions?.shippingMethods ?? []}
        paymentMethods={shippingOptions?.paymentMethods ?? []}
      />

      <div className="sm:hidden mt-8 pt-4">
        <PurchaseActionsBox
          unitPrice={product.price}
          quantity={quantity}
          addInsurance={addInsurance}
          onToggleInsurance={setAddInsurance}
          onShopNow={handleShopNow}
          onAddToBasket={handleAddToBasket}
          disabled={selectedVariant.stock <= 0}
        />
      </div>

      <ProductShelfSwiper
        title="You might also like"
        products={recommendedProducts}
        onAddToCart={(p, v) => addToCart(p, v, 1)}
      />

      {recentlyViewedProducts.length > 0 && (
        <ProductShelfSwiper
          title="RECENTLY VIEWED"
          products={recentlyViewedProducts}
          onAddToCart={(p, v) => addToCart(p, v, 1)}
        />
      )}
    </div>
  );
}
