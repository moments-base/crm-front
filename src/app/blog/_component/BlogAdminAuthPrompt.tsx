"use client";

import React from "react";
import Link from "next/link";
import { Lock } from "lucide-react";

interface BlogAdminAuthPromptProps {
  adminPasswordInput: string;
  setAdminPasswordInput: (val: string) => void;
  authError: string;
  setAuthError: (val: string) => void;
  handleAdminAuth: (e: React.FormEvent) => void;
}

export function BlogAdminAuthPrompt({
  adminPasswordInput,
  setAdminPasswordInput,
  authError,
  setAuthError,
  handleAdminAuth,
}: BlogAdminAuthPromptProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm p-8 rounded-3xl bg-white border border-neutral-200 shadow-xl space-y-6 text-center animate-slideUp">
        <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-900 flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-lg font-medium text-neutral-900 tracking-tight">
            관리자 전용 작성 페이지
          </h2>
          <p className="text-xs text-neutral-500 font-normal leading-relaxed">
            블로그 글 작성 및 수정은 관리자만 가능합니다. 계속하려면 관리자 비밀번호를 입력하세요.
          </p>
        </div>

        <form onSubmit={handleAdminAuth} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-normal text-neutral-600 mb-1.5">
              관리자 비밀번호
            </label>
            <input
              type="password"
              placeholder="비밀번호 입력..."
              value={adminPasswordInput}
              onChange={(e) => {
                setAdminPasswordInput(e.target.value);
                setAuthError("");
              }}
              autoFocus
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 transition-colors"
            />
            {authError && (
              <p className="text-[11px] text-rose-600 font-normal mt-1.5">
                {authError}
              </p>
            )}
            <div className="mt-2.5 p-2.5 rounded-lg bg-neutral-50 border border-neutral-200/60 text-[11px] text-neutral-500 font-normal">
              💡 데모 기본 비밀번호:{" "}
              <code className="font-mono text-neutral-900 font-medium">admin1234</code>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Link
              href="/blog"
              className="flex-1 py-2.5 rounded-xl border border-neutral-200 text-xs font-normal text-neutral-600 text-center hover:border-neutral-900 transition-colors"
            >
              블로그로 돌아가기
            </Link>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-neutral-900 text-white text-xs font-normal hover:bg-neutral-800 transition-colors"
            >
              인증 후 작성
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
