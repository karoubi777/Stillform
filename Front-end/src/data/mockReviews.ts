import type { ProductReview } from "../types/product";

export const mockProductReviews: Record<number, ProductReview[]> = {
  301: [
    {
      id: 1,
      productId: 301,
      title: "Its really amazing",
      author: "Sara macknail",
      rating: 5,
      date: "2025-02-14",
      advantages: "Color, Size",
      disadvantages: "-",
      comment:
        "What sets this brand apart from others is their ability to create timeless pieces that never go out of style. Their designs are sophisticated and elegant, catering to individuals who appreciate refined fashion.",
      images: [
        "/images/homepage/top100/photo-1.png",
        "/images/homepage/top100/photo-2.png",
      ],
      likes: 2,
      dislikes: 1,
      userVote: null,
    },
    {
      id: 2,
      productId: 301,
      title: "I was satisfied but...",
      author: "Mini rey",
      rating: 4,
      date: "2025-01-29",
      advantages: "Size, style",
      disadvantages: "The color was a little lighter than the photo",
      comment:
        "The fabric used in this clothing line is of superior quality, providing a luxurious feel against the skin. It not only looks stunning but also feels incredibly comfortable to wear.",
      images: ["/images/homepage/top100/photo-3.png"],
      likes: 1,
      dislikes: 5,
      userVote: null,
    },
  ],
  302: [
    {
      id: 3,
      productId: 302,
      title: "Great daily fit",
      author: "Alex Carter",
      rating: 5,
      date: "2025-02-10",
      advantages: "Breathable fabric, clean stitching",
      disadvantages: "-",
      comment:
        "Fits true to size and holds its shape well after washing. Ideal for warm-weather layering.",
      images: ["/images/general-products/photo1.png"],
      likes: 4,
      dislikes: 0,
      userVote: null,
    },
  ],
  101: [
    {
      id: 4,
      productId: 101,
      title: "Worth every dollar",
      author: "Lina Gomez",
      rating: 5,
      date: "2025-02-02",
      advantages: "Cut, drape, texture",
      disadvantages: "-",
      comment:
        "Looks effortless both dressed up and casual. Easily one of my favorite pieces from Top 100.",
      images: ["/images/homepage/top100/photo-1.png"],
      likes: 6,
      dislikes: 0,
      userVote: null,
    },
  ],
};
