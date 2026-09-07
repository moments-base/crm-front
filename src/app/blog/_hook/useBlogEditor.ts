"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BlogCategory } from "@/types/blog";
import {
  getBlogPostBySlug,
  saveBlogPost,
  isAdminAuthenticated,
  setAdminAuthenticated,
  verifyAdminPassword,
} from "@/lib/blogData";
import { UseBlogEditorReturn } from "../_lib/types";

export function useBlogEditor(): UseBlogEditorReturn {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editSlug = searchParams.get("edit");

  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");

  // Editor Form State
  const [postId, setPostId] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [slug, setSlug] = useState<string>("");
  const [category, setCategory] = useState<BlogCategory>("파이프라인 전략");
  const [summary, setSummary] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [tagsInput, setTagsInput] = useState<string>("");
  const [readTime, setReadTime] = useState<string>("5분");
  const [authorName, setAuthorName] = useState<string>("김민우");
  const [authorRole, setAuthorRole] = useState<string>("NextCRM 대표 & B2B 영업 컨설턴트");
  const [isFeatured, setIsFeatured] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      const authed = isAdminAuthenticated();
      setIsAdmin(authed);

      if (editSlug) {
        const existing = getBlogPostBySlug(editSlug);
        if (existing) {
          setPostId(existing.id);
          setTitle(existing.title);
          setSlug(existing.slug);
          setCategory(existing.category);
          setSummary(existing.summary);
          setContent(existing.content);
          setTagsInput(existing.tags.join(", "));
          setReadTime(existing.readTime);
          setAuthorName(existing.author.name);
          setAuthorRole(existing.author.role);
          setIsFeatured(existing.isFeatured || false);
        }
      }
    });
  }, [editSlug]);

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyAdminPassword(adminPasswordInput)) {
      setAdminAuthenticated(true);
      setIsAdmin(true);
      setAuthError("");
    } else {
      setAuthError("비밀번호가 올바르지 않습니다. (기본 비밀번호: admin1234)");
    }
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editSlug) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-zA-Z0-9가-힣\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
      setSlug(generated);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("제목을 입력해주세요.");
      return;
    }
    if (!content.trim()) {
      alert("본문 내용을 작성해주세요.");
      return;
    }

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const saved = saveBlogPost({
      id: postId || undefined,
      title: title.trim(),
      slug: slug.trim() || undefined,
      category,
      summary: summary.trim() || content.slice(0, 120) + "...",
      content,
      tags: tags.length > 0 ? tags : ["CRM", "B2B세일즈"],
      readTime: readTime.trim() || "5분",
      isFeatured,
      author: {
        name: authorName.trim() || "김민우",
        role: authorRole.trim() || "NextCRM 대표",
        avatarText: (authorName.trim() || "김")[0],
      },
    });

    setToastMessage("아티클이 성공적으로 저장되었습니다.");
    setTimeout(() => {
      router.push(`/blog/${saved.slug}`);
    }, 500);
  };

  return {
    isAdmin,
    adminPasswordInput,
    setAdminPasswordInput,
    authError,
    setAuthError,
    handleAdminAuth,
    editSlug,
    title,
    slug,
    setSlug,
    category,
    setCategory,
    summary,
    setSummary,
    content,
    setContent,
    tagsInput,
    setTagsInput,
    readTime,
    setReadTime,
    authorName,
    setAuthorName,
    authorRole,
    setAuthorRole,
    isFeatured,
    setIsFeatured,
    activeTab,
    setActiveTab,
    toastMessage,
    handleTitleChange,
    handleSubmit,
  };
}
