// src/hooks/useBlogInteractions.ts
import { useLocalStorage } from "../hooks/useStorage"; // Adjust path to where your hook file is located
import type { BlogReview } from "../types/product";
import { INITIAL_BLOG_COMMENTS } from "../data/BlogPage/mockBlogComments";

export function useBlogInteractions() {
  // 1. Liked Blogs
  const [likedPostIds, setLikedPostIds] = useLocalStorage<number[]>(
    "liked_blog_posts",
    [],
  );

  // 2. Bookmarked (Wishlist) Blogs
  const [bookmarkedPostIds, setBookmarkedPostIds] = useLocalStorage<number[]>(
    "bookmarked_blog_posts",
    [],
  );

  // 3. Comments per Blog Post (Record<postId, BlogReview[]>)
  const [commentsMap, setCommentsMap] = useLocalStorage<
    Record<number, BlogReview[]>
  >("blog_post_comments", INITIAL_BLOG_COMMENTS);

  // 4. Liked Reviews / Comments
  const [likedReviewIds, setLikedReviewIds] = useLocalStorage<number[]>(
    "liked_blog_reviews",
    [],
  );

  // 5. Current User Profile
  const [currentUserName, setCurrentUserName] = useLocalStorage<string>(
    "blog_current_user_name",
    "You",
  );

  // Toggle Blog Like
  function toggleLike(postId: number) {
    setLikedPostIds((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId],
    );
  }

  // Toggle Blog Wishlist / Bookmark
  function toggleBookmark(postId: number) {
    setBookmarkedPostIds((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId],
    );
  }

  // Toggle Review / Comment Like
  function toggleReviewLike(reviewId: number | string) {
    const numericId =
      typeof reviewId === "number" ? reviewId : Number(reviewId);
    setLikedReviewIds((prev) =>
      prev.includes(numericId)
        ? prev.filter((id) => id !== numericId)
        : [...prev, numericId],
    );
  }

  // Add a new comment to a specific blog
  function addComment(
    postId: number,
    commentText: string,
    authorName?: string,
  ) {
    const finalAuthor = (authorName || currentUserName || "You").trim();
    if (authorName && authorName !== currentUserName) {
      setCurrentUserName(finalAuthor);
    }

    const newComment: BlogReview = {
      id: Date.now(),
      author: finalAuthor,
      date: "Just now",
      comment: commentText.trim(),
      blogPostId: postId,
      likes: 0,
      isCurrentUser: true, // Marked to highlight in the UI!
    };

    setCommentsMap((prev) => ({
      ...prev,
      [postId]: [newComment, ...(prev[postId] || [])],
    }));
  }

  return {
    likedPostIds,
    bookmarkedPostIds,
    likedReviewIds,
    currentUserName,
    setCurrentUserName,
    isLiked: (postId: number) => likedPostIds.includes(postId),
    isBookmarked: (postId: number) => bookmarkedPostIds.includes(postId),
    isReviewLiked: (reviewId: number | string) =>
      likedReviewIds.includes(
        typeof reviewId === "number" ? reviewId : Number(reviewId),
      ),
    getComments: (postId: number) => commentsMap[postId] || [],
    toggleLike,
    toggleBookmark,
    toggleReviewLike,
    addComment,
  };
}
