// src/pages/BlogPage.tsx
import { useState, useEffect } from "react";
import { useBlogInteractions } from "../hooks/useBlogInteractions";

import {
  fetchBlogPageData,
  type BlogPagePayload,
} from "../services/blogService";

import BlogHero from "../components/blog/BlogHero";
import BlogFeaturedRow from "../components/blog/BlogFeaturedRow";
import BlogPostsGrid from "../components/blog/BlogPostsGrid";
import LatestReviewsSidebar from "../components/blog/LatestReviewsSidebar";
import BlogEditorialSection from "../components/blog/BlogEditorialSection";

import type { BlogPost } from "../types/product";

export default function BlogPage() {
  const [data, setData] = useState<BlogPagePayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Hook handles all localStorage persistence
  const {
    likedPostIds,
    bookmarkedPostIds,
    currentUserName,
    isLiked,
    isBookmarked,
    toggleLike,
    toggleBookmark,
    getComments,
    addComment,
  } = useBlogInteractions();

  // Reader Modal State
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [commentAuthor, setCommentAuthor] = useState(currentUserName);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchBlogPageData().then((payload) => {
      if (cancelled) return;
      setData(payload);
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function handleCommentSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedPost || !commentText.trim()) return;

    addComment(selectedPost.id, commentText, commentAuthor);
    setCommentText("");
  }

  if (isLoading || !data) {
    return (
      <div className="w-full py-20 text-center text-sm text-gray-500">
        Loading stories...
      </div>
    );
  }

  // Get active comments for the opened post
  const activeComments = selectedPost ? getComments(selectedPost.id) : [];
  const postIsLiked = selectedPost ? isLiked(selectedPost.id) : false;
  const postIsBookmarked = selectedPost ? isBookmarked(selectedPost.id) : false;

  return (
    <div className="w-full bg-white pb-14 text-left">
      {/* 1. HERO BANNER */}
      <BlogHero
        posts={data.heroPosts}
        likedIds={likedPostIds}
        bookmarkedIds={bookmarkedPostIds}
        onReadMore={setSelectedPost}
        onToggleLike={toggleLike}
        onToggleBookmark={toggleBookmark}
      />

      {/* 2. MAIN BLOG GRID + REVIEWS SIDEBAR */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[8.5%] pt-8 sm:pt-10">
        <div className="flex flex-col sm:flex-row items-start gap-5 lg:gap-6">
          <div className="w-full sm:flex-1 min-w-0">
            <BlogFeaturedRow
              widePost={data.featuredWide}
              portraitPost={data.featuredPortrait}
              onSelectPost={setSelectedPost}
            />

            <BlogPostsGrid
              posts={data.latestPosts}
              onSelectPost={setSelectedPost}
              onToggleLike={toggleLike}
            />
          </div>

          <LatestReviewsSidebar reviews={data.latestReviews} />
        </div>
      </section>

      <BlogEditorialSection />

      {/* ========================================================
          3. ARTICLE READER + REVIEWS MODAL
         ======================================================== */}
      {selectedPost && (
        <div
          onClick={() => setSelectedPost(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[620px] max-h-[90vh] overflow-y-auto bg-white rounded-lg p-5 sm:p-7 shadow-2xl text-left animate-in zoom-in-95 duration-150"
          >
            {/* Header: Category & Close */}
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <span className="text-[11px] font-bold text-[#FF8A00] uppercase tracking-wider">
                  {selectedPost.category}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mt-0.5 leading-snug">
                  {selectedPost.title}
                </h2>
                <p className="text-[11px] text-gray-400 mt-1">
                  Published {selectedPost.publishedAt}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close modal"
                className="text-gray-400 hover:text-black p-1 text-lg font-bold transition"
              >
                ✕
              </button>
            </div>

            {/* ========================================================
                FIXED PICTURE FRAME:
                - Uses `object-contain` so pictures are NEVER cropped or distorted
                - Has a soft background and clean border
               ======================================================== */}
            <div className="w-full h-56 sm:h-72 rounded-md bg-[#F8F9FA] border border-gray-100 flex items-center justify-center p-2 overflow-hidden mb-4">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-contain object-center"
              />
            </div>

            {/* Article Content */}
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-5">
              {selectedPost.content}
            </p>

            {/* Interactive Actions Bar: Like + Bookmark Wishlist */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 text-xs">
              <div className="flex items-center gap-3">
                {/* LIKE BUTTON */}
                <button
                  type="button"
                  onClick={() => toggleLike(selectedPost.id)}
                  className={`inline-flex items-center gap-1.5 px-3 h-8 rounded border transition font-medium ${
                    postIsLiked
                      ? "border-[#FF3B16] text-[#FF3B16] bg-red-50"
                      : "border-gray-200 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>♥</span>
                  <span>
                    {selectedPost.likes + (postIsLiked ? 1 : 0)} Likes
                  </span>
                </button>

                {/* BOOKMARK / WISHLIST BUTTON */}
                <button
                  type="button"
                  onClick={() => toggleBookmark(selectedPost.id)}
                  className={`inline-flex items-center gap-1.5 px-3 h-8 rounded border transition font-medium ${
                    postIsBookmarked
                      ? "border-[#FF8A00] text-[#FF8A00] bg-orange-50"
                      : "border-gray-200 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>★</span>
                  <span>{postIsBookmarked ? "Saved" : "Save Story"}</span>
                </button>
              </div>

              <span className="text-gray-500 font-medium">
                {selectedPost.commentsCount + activeComments.length} Comments
              </span>
            </div>

            {/* ========================================================
                COMMENTS & REVIEWS SECTION
               ======================================================== */}
            <div className="pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wide text-gray-900 mb-3">
                Reader Comments &amp; Reviews ({activeComments.length})
              </h3>

              {/* Add Comment Form */}
              <form
                onSubmit={handleCommentSubmit}
                className="flex flex-col gap-2.5 mb-5 bg-[#F9FAFB] p-3 rounded-md border border-gray-100"
              >
                <input
                  type="text"
                  required
                  value={commentAuthor}
                  onChange={(e) => setCommentAuthor(e.target.value)}
                  placeholder="Your name"
                  className="w-full h-8 px-3 rounded border border-gray-200 bg-white text-xs text-gray-800 outline-none focus:border-gray-400"
                />
                <textarea
                  rows={2}
                  required
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment or review on this article..."
                  className="w-full p-2.5 rounded border border-gray-200 bg-white text-xs text-gray-800 outline-none focus:border-gray-400 resize-none"
                />
                <button
                  type="submit"
                  className="self-end px-4 h-8 rounded bg-[#3B72D9] hover:bg-[#2C62C9] text-white text-xs font-semibold active:scale-95 transition"
                >
                  Post Comment
                </button>
              </form>

              {/* Comments List */}
              <div className="flex flex-col gap-2.5">
                {activeComments.map((comment) => {
                  const isUser =
                    comment.isCurrentUser ||
                    comment.author.toLowerCase() ===
                      currentUserName.toLowerCase();

                  return (
                    <div
                      key={comment.id}
                      className={`p-3 rounded text-xs transition-colors ${
                        isUser
                          ? "bg-blue-50/70 border-l-4 border-[#3B72D9] shadow-xs"
                          : "bg-white border border-gray-100"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900">
                            {comment.author}
                          </span>
                          {/* USER HIGHLIGHT BADGE */}
                          {isUser && (
                            <span className="px-1.5 py-0.5 rounded bg-[#3B72D9] text-white text-[9px] font-bold uppercase tracking-wider">
                              You
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-gray-400">
                          {comment.date}
                        </span>
                      </div>
                      <p className="text-gray-700 mt-1 leading-relaxed">
                        {comment.comment}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
