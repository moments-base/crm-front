"use client";

import { useState, useEffect } from "react";
import { BlogPost } from "@/types/blog";
import { getBlogPosts, INITIAL_BLOG_POSTS } from "@/lib/blogData";
import { LandingPageHookReturn } from "../_lib/types";

export function useLandingPage(): LandingPageHookReturn {
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>(
    INITIAL_BLOG_POSTS.slice(0, 3)
  );

  useEffect(() => {
    const posts = getBlogPosts();
    queueMicrotask(() => {
      setRecentPosts(posts.slice(0, 3));
    });
  }, []);

  return {
    recentPosts,
  };
}
