import type { BlogReview } from "../../types/product";

export const INITIAL_BLOG_COMMENTS: Record<number, BlogReview[]> = {
  1: [
    {
      id: "seed-101",
      author: "Elena Rostova",
      date: "2 hours ago",
      comment:
        "The contrast between the fur coat and simple studio lighting is brilliant. Loved the styling tips!",
      blogPostId: 1,
      likes: 5,
    },
    {
      id: "seed-102",
      author: "Marcus Vance",
      date: "5 hours ago",
      comment: "Timeless minimalism never fails. Great article.",
      blogPostId: 1,
      likes: 2,
    },
  ],
  2: [
    {
      id: "seed-201",
      author: "Sophia Green",
      date: "1 day ago",
      comment:
        "Organic cotton and linen are indeed game changers. We need more articles on circular fashion.",
      blogPostId: 2,
      likes: 8,
    },
  ],
  3: [
    {
      id: "seed-301",
      author: "David Kim",
      date: "3 days ago",
      comment:
        "The move away from stiff corporate suits toward relaxed tailoring has made workday commutes so much better.",
      blogPostId: 3,
      likes: 4,
    },
  ],
};
