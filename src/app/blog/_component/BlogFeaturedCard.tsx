"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Clock, ArrowRight, Edit, Trash2 } from "lucide-react";
import { BlogPost } from "@/types/blog";

interface BlogFeaturedCardProps {
  post: BlogPost;
  isAdmin: boolean;
  handleDeletePost: (post: BlogPost) => void;
}

export function BlogFeaturedCard({
  post,
  isAdmin,
  handleDeletePost,
}: BlogFeaturedCardProps) {
  return (
    <div className="p-8 sm:p-10 rounded-3xl bg-neutral-50 border border-neutral-200 relative group transition-all hover:border-neutral-900">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3.5 flex-1 min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-neutral-900 text-white">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-normal">
              <Sparkles className="w-3 h-3" />
              <span>추천 아티클</span>
            </span>
          </div>

          <Link href={`/blog/${post.slug}`} className="block">
            <h2 className="text-xl sm:text-2xl font-medium text-neutral-900 tracking-tight group-hover:text-neutral-700 transition-colors">
              {post.title}
            </h2>
          </Link>

          <p className="text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed line-clamp-2">
            {post.summary}
          </p>

          <div className="flex items-center gap-4 text-xs text-neutral-400 pt-2 font-normal">
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-neutral-200 text-neutral-700 flex items-center justify-center text-[10px] font-medium">
                {post.author.avatarText}
              </div>
              <span className="text-neutral-700">{post.author.name}</span>
            </div>
            <span>·</span>
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{post.readTime}</span>
            </span>
          </div>
        </div>

        <div className="flex lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all"
          >
            <span>글 읽기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {isAdmin && (
            <div className="flex items-center gap-2 pt-1">
              <Link
                href={`/blog/write?edit=${post.slug}`}
                className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-white border border-transparent hover:border-neutral-200 transition-colors"
                title="글 수정"
              >
                <Edit className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={() => handleDeletePost(post)}
                className="p-2 rounded-lg text-neutral-400 hover:text-rose-600 hover:bg-white border border-transparent hover:border-neutral-200 transition-colors"
                title="글 삭제"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
