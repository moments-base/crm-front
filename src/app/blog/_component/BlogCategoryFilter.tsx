"use client";

import React from "react";
import { Search } from "lucide-react";
import { BLOG_CATEGORIES } from "@/lib/blogData";

interface BlogCategoryFilterProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export function BlogCategoryFilter({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
}: BlogCategoryFilterProps) {
  return (
    <section className="max-w-5xl mx-auto px-6 w-full mb-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-neutral-100">
        {/* Categories */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto no-scrollbar pb-1 sm:pb-0">
          {["전체", ...BLOG_CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? "bg-neutral-900 text-white font-medium"
                  : "bg-white border border-neutral-200 text-neutral-600 hover:border-neutral-900 font-normal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Box */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="제목, 태그, 저자 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-neutral-200 rounded-xl placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
          />
        </div>
      </div>
    </section>
  );
}
