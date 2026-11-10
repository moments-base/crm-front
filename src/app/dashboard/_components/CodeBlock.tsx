"use client";

import { useState } from "react";
import { Check, Copy } from "@/components/ui/icons";

type CodeBlockProps = {
  code: string;
  label?: string;
};

export function CodeBlock({ code, label }: CodeBlockProps) {
  const [isCopied, setIsCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 1800);
    } catch {
      setIsCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-deep/15 bg-[#172b30] shadow-sm">
      <div className="flex min-h-10 items-center justify-between border-b border-white/8 px-4">
        <span className="font-mono text-mini font-semibold tracking-wide text-white/45 uppercase">
          {label ?? "Code"}
        </span>
        <button
          type="button"
          onClick={() => void copyCode()}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-mini font-semibold text-white/55 transition-colors hover:bg-white/8 hover:text-white"
          aria-label="코드 복사"
        >
          {isCopied ? <Check className="size-3.5 text-brand-cyan" /> : <Copy className="size-3.5" />}
          {isCopied ? "복사됨" : "복사"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-mini leading-6 text-slate-200 sm:p-5 sm:text-xs">
        <code>{code}</code>
      </pre>
    </div>
  );
}
