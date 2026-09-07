"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/app/_component/SiteHeader";
import { useBlogPostDetail } from "../_hook";
import {
  BlogDetailHeader,
  BlogMarkdownContent,
  BlogRelatedPosts,
} from "../_component";

export default function BlogPostDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const {
    post,
    relatedPosts,
    isAdmin,
    toastMessage,
    handleShare,
    handleDelete,
  } = useBlogPostDetail(slug);

  if (post === undefined) {
    return null; // Loading
  }

  if (post === null) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h1 className="text-xl font-medium text-neutral-900">
          존재하지 않는 블로그 글입니다.
        </h1>
        <p className="text-xs text-neutral-500 font-normal">
          삭제되었거나 주소가 올바르지 않습니다.
        </p>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-normal text-white bg-neutral-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>블로그 목록으로</span>
        </Link>
      </div>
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

      {/* Main Article Container */}
      <article className="max-w-3xl mx-auto px-6 w-full pt-10 pb-20 space-y-8 flex-1">
        <BlogDetailHeader
          post={post}
          isAdmin={isAdmin}
          handleShare={handleShare}
          handleDelete={handleDelete}
        />

        {/* Article Body Content */}
        <div className="pt-6">
          <BlogMarkdownContent content={post.content} />
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="pt-8 border-t border-neutral-100">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-normal bg-neutral-100 text-neutral-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="p-8 rounded-2xl bg-neutral-50 border border-neutral-200 mt-12 space-y-4 text-center sm:text-left sm:flex sm:items-center sm:justify-between sm:space-y-0">
          <div className="space-y-1">
            <h3 className="text-base font-medium text-neutral-900">
              실시간 파이프라인 관리, NextCRM에서 지금 시작하세요
            </h3>
            <p className="text-xs text-neutral-500 font-normal">
              복잡한 설정 없이 드래그앤드롭 칸반과 병목 진단을 즉시 사용할 수 있습니다.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all shrink-0"
          >
            <span>무료로 체험하기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Related Posts */}
        <BlogRelatedPosts relatedPosts={relatedPosts} />
      </article>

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
              블로그 목록
            </Link>
            <Link
              href="/dashboard"
              className="hover:text-neutral-900 transition-colors"
            >
              대시보드
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
