"use client";

import React from "react";
import Link from "next/link";
import {
  PenSquare,
  Lock,
  Unlock,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import { SiteHeader } from "@/app/_component/SiteHeader";
import { useBlogList } from "./_hook";
import {
  BlogAuthModal,
  BlogFeaturedCard,
  BlogPostCard,
  BlogCategoryFilter,
} from "./_component";

export default function BlogListPage() {
  const {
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
  } = useBlogList();

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white flex flex-col font-sans">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white text-xs px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 animate-slideUp">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Unified Site Header - Exact match with landing page */}
      <SiteHeader />

      {/* Hero Banner with Integrated Admin Controls */}
      <section className="pt-16 pb-12 px-6 max-w-5xl mx-auto text-center space-y-5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200 bg-white text-xs text-neutral-600 shadow-2xs">
            <BookOpen className="w-3.5 h-3.5 text-neutral-900" />
            <span className="font-normal">B2B Sales & Retention Insights</span>
          </div>

          {/* Admin Controls */}
          {isAdmin ? (
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-normal">
                <Unlock className="w-3 h-3 text-emerald-600" />
                <span>관리자 모드</span>
              </span>
              <Link
                href="/blog/write"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all shadow-xs"
              >
                <PenSquare className="w-3 h-3" />
                <span>새 글 작성</span>
              </Link>
              <button
                onClick={handleAdminLogout}
                className="text-xs text-neutral-400 hover:text-neutral-900 underline ml-1"
              >
                로그아웃
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setAuthError("");
                setIsAuthModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-normal text-neutral-500 bg-white border border-neutral-200 hover:border-neutral-900 hover:text-neutral-900 transition-colors"
            >
              <Lock className="w-3 h-3 text-neutral-400" />
              <span>관리자 로그인</span>
            </button>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-neutral-900 leading-tight">
          NextCRM 세일즈 & 리텐션 블로그
        </h1>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed">
          초기 B2B 스타트업과 소규모 영업팀을 위한 영업 파이프라인 관리, 병목 해소,
          고객 생애주기 리텐션 실전 가이드를 전합니다.
        </p>
      </section>

      {/* Filter & Search Bar Component */}
      <BlogCategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Posts List */}
      <main className="max-w-5xl mx-auto px-6 w-full flex-1 pb-24 space-y-10">
        {filteredPosts.length === 0 ? (
          <div className="py-20 text-center space-y-3">
            <p className="text-sm text-neutral-500 font-normal">
              검색 조건에 맞는 아티클이 없습니다.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("전체");
                setSearchQuery("");
              }}
              className="text-xs text-neutral-900 underline font-normal hover:text-neutral-600"
            >
              필터 초기화
            </button>
          </div>
        ) : (
          <>
            {/* Featured Post (if available and no deep search query) */}
            {featuredPost && !searchQuery && (
              <BlogFeaturedCard
                post={featuredPost}
                isAdmin={isAdmin}
                handleDeletePost={handleDeletePost}
              />
            )}

            {/* Grid of Regular Posts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(searchQuery ? filteredPosts : regularPosts).map((post) => (
                <BlogPostCard
                  key={post.id}
                  post={post}
                  isAdmin={isAdmin}
                  handleDeletePost={handleDeletePost}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Admin Authentication Modal */}
      <BlogAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        adminPasswordInput={adminPasswordInput}
        setAdminPasswordInput={setAdminPasswordInput}
        authError={authError}
        setAuthError={setAuthError}
        handleAdminLogin={handleAdminLogin}
      />

      {/* Footer */}
      <footer className="mt-auto border-t border-neutral-100 py-10 px-6 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-normal text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="font-medium text-neutral-900">NextCRM</span>
            <span>·</span>
            <span>B2B 세일즈 & 고객 생애주기 관리 시스템</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-neutral-900 transition-colors">
              메인 홈
            </Link>
            <Link href="/blog" className="text-neutral-900 font-medium">
              블로그
            </Link>
            <Link href="/dashboard" className="hover:text-neutral-900 transition-colors">
              대시보드
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
