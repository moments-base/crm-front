"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Clock } from "lucide-react";
import { BlogPost } from "@/types/blog";

interface LandingRecentBlogProps {
  recentPosts: BlogPost[];
}

export function LandingRecentBlog({ recentPosts }: LandingRecentBlogProps) {
  return (
    <section className="py-24 px-6 border-t border-neutral-100 bg-neutral-50/60">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 bg-white text-xs text-neutral-600 mb-3">
              <BookOpen className="w-3.5 h-3.5 text-neutral-900" />
              <span>NextCRM 지식 라이브러리</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900">
              성공적인 B2B 세일즈를 위한 최신 CRM 인사이트
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 font-normal mt-1.5">
              초기 스타트업부터 스케일업 기업까지 바로 적용할 수 있는 파이프라인 관리와 고객 리텐션 실무 가이드
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-normal text-neutral-900 hover:text-neutral-600 transition-colors shrink-0"
          >
            <span>블로그 전체 아티클 보기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-all flex flex-col justify-between space-y-4 shadow-2xs"
            >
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

                <h3 className="text-sm sm:text-base font-medium text-neutral-900 tracking-tight group-hover:text-neutral-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>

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
                <span>{post.publishedAt}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
