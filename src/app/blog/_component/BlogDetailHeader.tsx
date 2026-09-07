"use client";

import React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Share2,
  Edit,
  Trash2,
  Sparkles,
  Clock,
} from "lucide-react";
import { BlogPost } from "@/types/blog";

interface BlogDetailHeaderProps {
  post: BlogPost;
  isAdmin: boolean;
  handleShare: () => void;
  handleDelete: () => void;
}

export function BlogDetailHeader({
  post,
  isAdmin,
  handleShare,
  handleDelete,
}: BlogDetailHeaderProps) {
  return (
    <>
      {/* Navigation & Actions Top Bar */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-neutral-100 text-xs">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-neutral-400 font-normal">
          <Link href="/" className="hover:text-neutral-700">
            홈
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/blog" className="hover:text-neutral-700">
            블로그
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-neutral-600 truncate">{post.category}</span>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 border border-neutral-200 transition-colors text-xs font-normal"
            title="글 공유하기"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>공유</span>
          </button>

          {isAdmin && (
            <div className="flex items-center gap-1.5 pl-2 border-l border-neutral-200">
              <Link
                href={`/blog/write?edit=${post.slug}`}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-normal text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors"
              >
                <Edit className="w-3 h-3" />
                <span>수정</span>
              </Link>
              <button
                onClick={handleDelete}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-normal text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                <span>삭제</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Article Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-normal bg-neutral-100 text-neutral-800">
            {post.category}
          </span>
          {post.isFeatured && (
            <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-normal">
              <Sparkles className="w-3 h-3" />
              <span>추천 아티클</span>
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-neutral-900 leading-[1.25]">
          {post.title}
        </h1>

        <p className="text-sm sm:text-base text-neutral-500 font-normal leading-relaxed pt-1">
          {post.summary}
        </p>

        {/* Author & Meta */}
        <div className="flex items-center justify-between pt-4 border-t border-b border-neutral-100 py-3.5 text-xs font-normal text-neutral-400">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center text-xs font-medium">
              {post.author.avatarText}
            </div>
            <div>
              <span className="font-medium text-neutral-900 block">
                {post.author.name}
              </span>
              <span className="text-[11px] text-neutral-400">
                {post.author.role}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime}</span>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
