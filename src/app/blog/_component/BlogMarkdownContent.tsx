"use client";

import React from "react";

interface BlogMarkdownContentProps {
  content: string;
  className?: string;
}

export function BlogMarkdownContent({
  content,
  className = "",
}: BlogMarkdownContentProps) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let listBuffer: string[] = [];

  const parseInlineFormatting = (text: string) => {
    // Split by bold (**text**) and code (`text`)
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-neutral-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={i}
            className="px-1.5 py-0.5 rounded bg-neutral-100 font-mono text-xs text-neutral-800"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  const flushList = () => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul
          key={`list-${elements.length}`}
          className="my-4 space-y-2 text-sm sm:text-base text-neutral-600 leading-relaxed list-disc list-inside"
        >
          {listBuffer.map((item, idx) => (
            <li key={idx} className="pl-1">
              {parseInlineFormatting(item)}
            </li>
          ))}
        </ul>
      );
      listBuffer = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    if (trimmed.startsWith("- ")) {
      listBuffer.push(trimmed.slice(2));
      return;
    }

    flushList();

    if (!trimmed) {
      elements.push(<div key={`empty-${idx}`} className="h-4" />);
      return;
    }

    if (trimmed.startsWith("## ")) {
      elements.push(
        <h2
          key={idx}
          className="text-xl sm:text-2xl font-medium text-neutral-900 tracking-tight mt-10 mb-4 pt-4 border-t border-neutral-100 first:border-0 first:mt-0"
        >
          {trimmed.slice(3)}
        </h2>
      );
      return;
    }

    if (trimmed.startsWith("### ")) {
      elements.push(
        <h3
          key={idx}
          className="text-lg sm:text-xl font-medium text-neutral-900 tracking-tight mt-8 mb-3"
        >
          {trimmed.slice(4)}
        </h3>
      );
      return;
    }

    if (trimmed.startsWith("> ")) {
      elements.push(
        <blockquote
          key={idx}
          className="p-4 my-4 rounded-xl bg-neutral-50 border-l-2 border-neutral-900 text-sm sm:text-base text-neutral-600 font-normal italic leading-relaxed"
        >
          {parseInlineFormatting(trimmed.slice(2))}
        </blockquote>
      );
      return;
    }

    elements.push(
      <p
        key={idx}
        className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed my-2"
      >
        {parseInlineFormatting(trimmed)}
      </p>
    );
  });

  flushList();

  return <div className={`space-y-1 font-sans ${className}`}>{elements}</div>;
}
