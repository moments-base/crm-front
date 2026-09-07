"use client";

import React from "react";
import Link from "next/link";
import { Clock, Edit, Trash2 } from "lucide-react";
import { BlogPost } from "@/types/blog";

interface BlogPostCardProps {
  post: BlogPost;
  isAdmin: boolean;
  handleDeletePost: (post: BlogPost) => void;
}

export function BlogPostCard({
  post,
  isAdmin,
  handleDeletePost,
}: BlogPostCardProps) {
  return (
    <div className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-all flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-neutral-100 text-neutral-700">
            {post.category}
          </span>
          <span className="text-[11px] text-neutral-400 font-normal flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{post.readTime}</span>
          </span>
        </div>

        <Link href={`/blog/${post.slug}`} className="block">
          <h3 className="text-base font-medium text-neutral-900 tracking-tight group-hover:text-neutral-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>

        <p className="text-xs text-neutral-500 font-normal line-clamp-2 leading-relaxed">
          {post.summary}
        </p>
      </div>

      <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-400 font-normal">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-neutral-200 text-neutral-700 flex items-center justify-center text-[10px] font-medium">
            {post.author.avatarText}
          </div>
          <span className="text-neutral-700">{post.author.name}</span>
        </div>

        {isAdmin ? (
          <div className="flex items-center gap-1.5">
            <Link
              href={`/blog/write?edit=${post.slug}`}
              className="p-1 rounded text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
              title="수정"
            >
              <Edit className="w-3 h-3" />
            </Link>
            <button
              onClick={() => handleDeletePost(post)}
              className="p-1 rounded text-neutral-400 hover:text-rose-600 hover:bg-neutral-100 transition-colors"
              title="삭제"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <span>{post.publishedAt}</span>
        )}
      </div>
    </div>
  );
}
