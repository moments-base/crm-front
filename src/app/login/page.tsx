"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import GoogleSignInButton from "./_components/GoogleSignInButton";
import useGoogleSignIn from "./_hook/useGoogleSignIn";

export default function LoginPage() {

  const {
    handleGoogleLogin,
    isAuthenticated,
    user,
    backendOnline,
    clientIdConfigured
  } = useGoogleSignIn();

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between selection:bg-neutral-900 selection:text-white font-sans">
      {/* Top Bar */}
      <header className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto w-full">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>홈으로 돌아가기</span>
        </Link>

        {/* Backend Status Indicator */}
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] bg-white border border-neutral-200 shadow-2xs">
          <span
            className={`w-2 h-2 rounded-full ${backendOnline === null
                ? "bg-neutral-300 animate-pulse"
                : backendOnline
                  ? "bg-emerald-500"
                  : "bg-amber-500"
              }`}
          />
          <span className="text-neutral-600">
            {backendOnline === null
              ? "백엔드 상태 확인 중..."
              : backendOnline
                ? "백엔드 서버 연결됨"
                : "백엔드 연결 대기 (localhost:8080)"}
          </span>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white border border-neutral-200/80 rounded-2xl p-8 sm:p-10 shadow-sm relative overflow-hidden">
          {/* Header Brand */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-white flex items-center justify-center text-lg font-semibold shadow-xs mb-4">
              M
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold text-neutral-900 tracking-tight">
              MomentBase 로그인
            </h1>
            <p className="text-xs text-neutral-500 mt-1.5 max-w-xs">
              Google 소셜 계정으로 빠르고 안전하게 시작하세요.
            </p>
          </div>

          {/* Already logged in notice */}
          {isAuthenticated && (
            <div className="mb-6 p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700">
              <div className="flex items-center gap-2 font-medium text-neutral-900 mb-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>이미 로그인되어 있습니다</span>
              </div>
              <p className="text-neutral-500 mb-3">
                현재 <strong className="text-neutral-900">{user?.name || "사용자"}</strong>님으로 로그인 중입니다.
              </p>
              <Link
                href="/dashboard/sales"
                className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-neutral-900 text-white hover:bg-neutral-800 transition-colors font-medium"
              >
                <span>대시보드로 이동</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* Missing Google Client ID Warning */}
          {!clientIdConfigured && (
            <div className="mb-6 p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900">
              <div className="flex items-center gap-1.5 font-medium mb-1">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Google Client ID 설정 필요</span>
              </div>
              <p className="text-[11px] text-amber-800/80 leading-relaxed mb-2">
                구글 로그인을 사용하려면 <code className="px-1 py-0.5 bg-white/60 rounded text-neutral-800">.env.local</code> 파일의 <code className="px-1 py-0.5 bg-white/60 rounded text-neutral-800">NEXT_PUBLIC_GOOGLE_CLIENT_ID</code>를 설정해야 합니다.
              </p>
              <div className="text-[10px] text-amber-700 bg-amber-100/50 p-2 rounded">
                Google Cloud Console &gt; API 및 서비스 &gt; 사용자 인증 정보에서 발급받으실 수 있습니다.
              </div>
            </div>
          )}

          {/* Google Sign-in Button */}
          <div className="space-y-4">
            <GoogleSignInButton handleGoogleLogin={handleGoogleLogin} />
          </div>

          {/* Security Note */}
          <div className="mt-8 flex items-center justify-center gap-1.5 text-[11px] text-neutral-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Google OAuth 2.0 프로토콜로 안전하게 암호화됩니다</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-neutral-400">
        &copy; {new Date().getFullYear()} MomentBase. All rights reserved.
      </footer>
    </div>
  );
}
