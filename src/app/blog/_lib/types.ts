import React from "react";
import { BlogPost, BlogCategory } from "@/types/blog";

export interface UseBlogListReturn {
  posts: BlogPost[];
  filteredPosts: BlogPost[];
  featuredPost: BlogPost | undefined;
  regularPosts: BlogPost[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isAdmin: boolean;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  adminPasswordInput: string;
  setAdminPasswordInput: (val: string) => void;
  authError: string;
  setAuthError: (err: string) => void;
  toastMessage: string | null;
  handleAdminLogin: (e: React.FormEvent) => void;
  handleAdminLogout: () => void;
  handleDeletePost: (post: BlogPost) => void;
}

export interface UseBlogPostDetailReturn {
  post: BlogPost | null | undefined;
  relatedPosts: BlogPost[];
  isAdmin: boolean;
  toastMessage: string | null;
  handleShare: () => void;
  handleDelete: () => void;
}

export interface UseBlogEditorReturn {
  isAdmin: boolean;
  adminPasswordInput: string;
  setAdminPasswordInput: (val: string) => void;
  authError: string;
  setAuthError: (err: string) => void;
  handleAdminAuth: (e: React.FormEvent) => void;
  editSlug: string | null;
  title: string;
  slug: string;
  setSlug: (val: string) => void;
  category: BlogCategory;
  setCategory: (val: BlogCategory) => void;
  summary: string;
  setSummary: (val: string) => void;
  content: string;
  setContent: (val: string) => void;
  tagsInput: string;
  setTagsInput: (val: string) => void;
  readTime: string;
  setReadTime: (val: string) => void;
  authorName: string;
  setAuthorName: (val: string) => void;
  authorRole: string;
  setAuthorRole: (val: string) => void;
  isFeatured: boolean;
  setIsFeatured: (val: boolean) => void;
  activeTab: "edit" | "preview";
  setActiveTab: (tab: "edit" | "preview") => void;
  toastMessage: string | null;
  handleTitleChange: (val: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
}
