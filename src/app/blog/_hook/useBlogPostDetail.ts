"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { BlogPost } from "@/types/blog";
import {
  getBlogPostBySlug,
  getBlogPosts,
  deleteBlogPost,
  isAdminAuthenticated,
} from "@/lib/blogData";
import { UseBlogPostDetailReturn } from "../_lib/types";

export function useBlogPostDetail(slug: string): UseBlogPostDetailReturn {
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null | undefined>(undefined);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    queueMicrotask(() => {
      const found = getBlogPostBySlug(slug);
      setPost(found || null);
      setIsAdmin(isAdminAuthenticated());

      const all = getBlogPosts();
      const related = all.filter((p) => p.slug !== slug).slice(0, 3);
      setRelatedPosts(related);
    });
  }, [slug]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      showToast("글 링크가 클립보드에 복사되었습니다.");
    }
  };

  const handleDelete = () => {
    if (!post) return;
    if (confirm(`'${post.title}' 글을 정말 삭제하시겠습니까?`)) {
      deleteBlogPost(post.id);
      router.push("/blog");
    }
  };

  return {
    post,
    relatedPosts,
    isAdmin,
    toastMessage,
    handleShare,
    handleDelete,
  };
}
