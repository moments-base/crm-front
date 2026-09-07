"use client";

import React, { useState, useEffect, useMemo } from "react";
import { BlogPost } from "@/types/blog";
import {
  getBlogPosts,
  deleteBlogPost,
  isAdminAuthenticated,
  setAdminAuthenticated,
  verifyAdminPassword,
} from "@/lib/blogData";
import { UseBlogListReturn } from "../_lib/types";

export function useBlogList(): UseBlogListReturn {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("전체");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      setPosts(getBlogPosts());
      setIsAdmin(isAdminAuthenticated());
    });
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyAdminPassword(adminPasswordInput)) {
      setAdminAuthenticated(true);
      setIsAdmin(true);
      setIsAuthModalOpen(false);
      setAdminPasswordInput("");
      setAuthError("");
      showToast("관리자로 인증되었습니다. 글 작성 및 수정 권한이 활성화되었습니다.");
    } else {
      setAuthError("비밀번호가 올바르지 않습니다. (기본 비밀번호: admin1234)");
    }
  };

  const handleAdminLogout = () => {
    setAdminAuthenticated(false);
    setIsAdmin(false);
    showToast("관리자 세션이 종료되었습니다.");
  };

  const handleDeletePost = (post: BlogPost) => {
    if (confirm(`'${post.title}' 글을 정말 삭제하시겠습니까?`)) {
      deleteBlogPost(post.id);
      setPosts(getBlogPosts());
      showToast("글이 삭제되었습니다.");
    }
  };

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "전체" || post.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query)) ||
        post.author.name.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const featuredPost = useMemo(() => {
    return filteredPosts.find((p) => p.isFeatured) || filteredPosts[0];
  }, [filteredPosts]);

  const regularPosts = useMemo(() => {
    return filteredPosts.filter((p) => p.id !== featuredPost?.id);
  }, [filteredPosts, featuredPost]);

  return {
    posts,
    filteredPosts,
    featuredPost,
    regularPosts,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    isAdmin,
    isAuthModalOpen,
    setIsAuthModalOpen,
    adminPasswordInput,
    setAdminPasswordInput,
    authError,
    setAuthError,
    toastMessage,
    handleAdminLogin,
    handleAdminLogout,
    handleDeletePost,
  };
}
