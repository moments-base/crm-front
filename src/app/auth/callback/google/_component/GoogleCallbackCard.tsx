"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, LogIn } from "lucide-react";
import { CallbackStatus } from "../_hook/useGoogleCallback";

interface GoogleCallbackCardProps {
  status: CallbackStatus;
  errorMessage: string;
  codeReceived: string;
  backendEndpoint: string;
  onBypassForDev: () => void;
}

/**
 * 1. 처리 중 뷰 (Processing View)
 */
function ProcessingView({
  backendEndpoint,
  codeReceived,
}: {
  backendEndpoint: string;
  codeReceived: string;
}) {
  return (
    <div className="flex flex-col items-center text-center py-6">
      <div className="relative mb-6">
        <div className="w-14 h-14 rounded-full border-3 border-neutral-100 border-t-neutral-900 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-neutral-900" />
        </div>
      </div>
      <h2 className="text-lg font-semibold text-neutral-900 mb-2">
        Google 인증 처리 중
      </h2>
      <p className="text-xs text-neutral-500 leading-relaxed max-w-xs mb-6">
        Google에서 발급한 인증 코드(code)를 백엔드 서버로 전송하여 토큰을 교환하고 있습니다.
      </p>

      <div className="w-full p-3 rounded-xl bg-neutral-50 border border-neutral-100 text-[11px] text-neutral-500 space-y-1 text-left">
        <div className="flex justify-between items-center text-neutral-400">
          <span>목적지:</span>
          <span className="font-mono text-[10px] text-neutral-700 truncate max-w-[200px]">
            {backendEndpoint}
          </span>
        </div>
        {codeReceived && (
          <div className="flex justify-between items-center text-neutral-400">
            <span>인가 코드(code):</span>
            <span className="font-mono text-[10px] text-neutral-700 truncate max-w-[200px]">
              {codeReceived.substring(0, 15)}...
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * 2. 성공 뷰 (Success View)
 */
function SuccessView() {
  return (
    <div className="flex flex-col items-center text-center py-6">
      <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
        <CheckCircle2 className="w-8 h-8" />
      </div>
      <h2 className="text-lg font-semibold text-neutral-900 mb-2">
        로그인 성공!
      </h2>
      <p className="text-xs text-neutral-500 mb-6">
        인증이 완료되었습니다. 잠시 후 대시보드로 이동합니다...
      </p>
      <div className="flex items-center gap-2 text-xs text-neutral-400">
        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        <span>대시보드로 자동 이동 중...</span>
      </div>
    </div>
  );
}

/**
 * 3. 에러 뷰 (Error View)
 */
function ErrorView({
  errorMessage,
  backendEndpoint,
  codeReceived,
  onBypassForDev,
}: {
  errorMessage: string;
  backendEndpoint: string;
  codeReceived: string;
  onBypassForDev: () => void;
}) {
  return (
    <div className="flex flex-col items-center text-center py-4">
      <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h2 className="text-lg font-semibold text-neutral-900 mb-2">
        인증 처리 실패
      </h2>
      <div className="w-full text-left p-3.5 rounded-xl bg-rose-50/70 border border-rose-100 text-rose-800 text-xs mb-5">
        <p className="font-medium mb-1">에러 내용:</p>
        <p className="text-[11px] text-rose-700 leading-relaxed whitespace-pre-wrap break-words">
          {errorMessage}
        </p>
      </div>

      <div className="w-full text-left p-3 rounded-xl bg-neutral-50 border border-neutral-100 text-[11px] text-neutral-500 mb-6 space-y-1">
        <div className="text-neutral-400 text-[10px]">전송 대상 백엔드 API:</div>
        <div className="font-mono text-[10px] text-neutral-800 truncate">
          {backendEndpoint}
        </div>
        {codeReceived && (
          <>
            <div className="text-neutral-400 text-[10px] pt-1">수신된 인가 코드(code):</div>
            <div className="font-mono text-[10px] text-neutral-800 truncate">
              {codeReceived}
            </div>
          </>
        )}
      </div>

      <div className="w-full space-y-2.5">
        <Link
          href="/login"
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-medium transition-colors"
        >
          <LogIn className="w-3.5 h-3.5" />
          <span>로그인 화면으로 돌아가기</span>
        </Link>

        {/* 개발 환경 편의 버튼 */}
        <button
          type="button"
          onClick={onBypassForDev}
          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-neutral-600 text-[11px] transition-colors cursor-pointer"
        >
          <span>(개발용) 임시 세션으로 대시보드 바로가기</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

/**
 * Google Callback Card UI 프레젠테이션 컴포넌트
 */
export function GoogleCallbackCard({
  status,
  errorMessage,
  codeReceived,
  backendEndpoint,
  onBypassForDev,
}: GoogleCallbackCardProps) {
  return (
    <div className="w-full max-w-md bg-white border border-neutral-200/80 rounded-2xl p-8 sm:p-10 shadow-sm">
      {status === "processing" && (
        <ProcessingView
          backendEndpoint={backendEndpoint}
          codeReceived={codeReceived}
        />
      )}

      {status === "success" && <SuccessView />}

      {status === "error" && (
        <ErrorView
          errorMessage={errorMessage}
          backendEndpoint={backendEndpoint}
          codeReceived={codeReceived}
          onBypassForDev={onBypassForDev}
        />
      )}
    </div>
  );
}
