"use client";

import React from "react";
import { Lock } from "lucide-react";

interface BlogAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  adminPasswordInput: string;
  setAdminPasswordInput: (val: string) => void;
  authError: string;
  setAuthError: (val: string) => void;
  handleAdminLogin: (e: React.FormEvent) => void;
}

export function BlogAuthModal({
  isOpen,
  onClose,
  adminPasswordInput,
  setAdminPasswordInput,
  authError,
  setAuthError,
  handleAdminLogin,
}: BlogAuthModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl border border-neutral-200 w-full max-w-sm p-6 space-y-5 shadow-2xl animate-slideUp">
        <div className="space-y-1.5 text-center">
          <div className="w-10 h-10 rounded-2xl bg-neutral-100 text-neutral-900 flex items-center justify-center mx-auto mb-3">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="text-base font-medium text-neutral-900 tracking-tight">
            관리자 인증
          </h3>
          <p className="text-xs text-neutral-500 font-normal">
            글 작성 및 관리는 인증된 관리자만 가능합니다.
          </p>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4">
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
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-200 rounded-xl placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
            />
            {authError && (
              <p className="text-[11px] text-rose-600 font-normal mt-1.5">
                {authError}
              </p>
            )}
            <div className="mt-2 p-2.5 rounded-lg bg-neutral-50 border border-neutral-200/60 text-[11px] text-neutral-500 font-normal">
              💡 데모 기본 비밀번호:{" "}
              <code className="font-mono text-neutral-900 font-medium">
                admin1234
              </code>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-neutral-200 text-xs font-normal text-neutral-600 hover:border-neutral-900 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-neutral-900 text-white text-xs font-normal hover:bg-neutral-800 transition-colors"
            >
              인증하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
