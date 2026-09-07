"use client";

import React from "react";
import Link from "next/link";
import { BlogPost } from "@/types/blog";

interface BlogRelatedPostsProps {
  relatedPosts: BlogPost[];
}

export function BlogRelatedPosts({ relatedPosts }: BlogRelatedPostsProps) {
  if (relatedPosts.length === 0) return null;

  return (
    <div className="pt-12 space-y-4">
      <h4 className="text-sm font-medium text-neutral-900">
        함께 읽으면 좋은 CRM 인사이트
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {relatedPosts.map((r) => (
          <Link
            key={r.id}
            href={`/blog/${r.slug}`}
            className="p-4 rounded-xl bg-white border border-neutral-200 hover:border-neutral-900 transition-all space-y-2 block group"
          >
            <span className="text-[11px] text-neutral-400 font-normal block">
              {r.category}
            </span>
            <h5 className="text-xs font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors line-clamp-2">
              {r.title}
            </h5>
            <span className="text-[10px] text-neutral-400 font-normal block pt-1">
              {r.readTime} 읽기
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
