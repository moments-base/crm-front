"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  PenSquare,
  Eye,
  Sparkles,
  CheckCircle2,
  Save,
  HelpCircle,
} from "lucide-react";
import { BlogCategory } from "@/types/blog";
import { BLOG_CATEGORIES } from "@/lib/blogData";
import { SiteHeader } from "@/app/_component/SiteHeader";
import { useBlogEditor } from "../_hook";
import { BlogAdminAuthPrompt, BlogMarkdownContent } from "../_component";

function BlogEditorContent() {
  const {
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
  } = useBlogEditor();

  if (!isAdmin) {
    return (
      <BlogAdminAuthPrompt
        adminPasswordInput={adminPasswordInput}
        setAdminPasswordInput={setAdminPasswordInput}
        authError={authError}
        setAuthError={setAuthError}
        handleAdminAuth={handleAdminAuth}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white flex flex-col font-sans">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white text-xs px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 animate-slideUp">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Unified Site Header */}
      <SiteHeader />

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 w-full py-8 flex-1 space-y-6">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
          <div className="flex items-center gap-3">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-normal text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>작성 취소 (목록으로)</span>
            </Link>
            <div className="w-px h-4 bg-neutral-200" />
            <h1 className="text-sm font-medium text-neutral-900">
              {editSlug ? "CRM 아티클 수정" : "새 CRM 아티클 작성"}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            {/* Tab switch */}
            <div className="flex items-center p-1 bg-neutral-100 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => setActiveTab("edit")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === "edit"
                    ? "bg-white text-neutral-900 font-medium shadow-xs"
                    : "text-neutral-500 hover:text-neutral-900 font-normal"
                }`}
              >
                <PenSquare className="w-3 h-3" />
                <span>에디터</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("preview")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === "preview"
                    ? "bg-white text-neutral-900 font-medium shadow-xs"
                    : "text-neutral-500 hover:text-neutral-900 font-normal"
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>미리보기</span>
              </button>
            </div>

            <button
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all shadow-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{editSlug ? "수정 완료" : "발행하기"}</span>
            </button>
          </div>
        </div>

        {activeTab === "edit" ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title & Slug */}
            <div className="space-y-4 p-6 rounded-2xl bg-white border border-neutral-200">
              <div>
                <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                  아티클 제목 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="예: B2B 영업 파이프라인에서 정체 딜을 구출하는 3단계 공식"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    URL 슬러그 (영문/숫자/하이픈)
                  </label>
                  <input
                    type="text"
                    placeholder="b2b-pipeline-rescue-formula"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    카테고리
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BlogCategory)}
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors"
                  >
                    {BLOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Meta information */}
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-4">
              <div>
                <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                  요약문 (목록 및 SNS 공유 시 노출)
                </label>
                <textarea
                  rows={2}
                  placeholder="아티클의 핵심 가치와 내용을 1~2줄로 요약하세요..."
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    태그 (쉼표로 구분)
                  </label>
                  <input
                    type="text"
                    placeholder="CRM, 파이프라인, B2B세일즈"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    예상 읽기 시간
                  </label>
                  <input
                    type="text"
                    placeholder="5분"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>
                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="featured-check"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900 w-4 h-4 cursor-pointer"
                  />
                  <label
                    htmlFor="featured-check"
                    className="text-xs font-normal text-neutral-700 cursor-pointer flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>추천 아티클로 지정</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-neutral-100">
                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    작성자 이름
                  </label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-normal text-neutral-600 mb-1.5">
                    작성자 직책 / 소개
                  </label>
                  <input
                    type="text"
                    value={authorRole}
                    onChange={(e) => setAuthorRole(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Markdown Content Editor */}
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-normal text-neutral-600">
                  본문 내용 (마크다운 지원) <span className="text-rose-500">*</span>
                </label>
                <span className="text-[11px] text-neutral-400 font-normal flex items-center gap-1">
                  <HelpCircle className="w-3 h-3" />
                  <span>## 대제목, ### 중제목, &gt; 인용구, - 불릿 지원</span>
                </span>
              </div>
              <textarea
                rows={18}
                placeholder="CRM 인사이트 및 실무 가이드를 작성하세요...&#10;&#10;## 1. 소제목 작성&#10;본문 단락을 여기에 입력하세요. **강조 텍스트** 사용이 가능합니다.&#10;&#10;> 고객의 소리를 듣는 것이 가장 빠른 지름길입니다.&#10;&#10;- 리드 관리 원칙 1&#10;- 리드 관리 원칙 2"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-4 text-xs font-mono bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors leading-relaxed"
              />
            </div>
          </form>
        ) : (
          /* Live Preview Tab using shared BlogMarkdownContent */
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-neutral-200 space-y-6 animate-fadeIn">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-normal bg-neutral-100 text-neutral-800">
                {category}
              </span>
              {isFeatured && (
                <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-normal">
                  <Sparkles className="w-3 h-3" />
                  <span>추천 아티클</span>
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900">
              {title || "아티클 제목이 여기에 표시됩니다"}
            </h1>

            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-normal">
              {summary || "요약문이 여기에 표시됩니다..."}
            </p>

            <div className="flex items-center gap-4 text-xs text-neutral-400 py-3 border-t border-b border-neutral-100 font-normal">
              <span className="text-neutral-900 font-medium">{authorName}</span>
              <span>·</span>
              <span>{authorRole}</span>
              <span>·</span>
              <span>{readTime}</span>
            </div>

            <div className="pt-4">
              <BlogMarkdownContent
                content={content || "본문 내용이 여기에 미리보기로 표시됩니다."}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function BlogEditorPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center text-xs text-neutral-400">
          에디터 로딩 중...
        </div>
      }
    >
      <BlogEditorContent />
    </Suspense>
  );
}
