import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import type { AuthUser } from "@/types/auth";
import signinCharacter from "../../../../public/charactor/signin-charactor.png";
import GoogleSignInButton from "./GoogleSignInButton";

interface DesktopLoginViewProps {
  isAuthenticated: boolean;
  user: AuthUser | null;
  clientIdConfigured: boolean;
  onGoogleLogin: () => void;
}

export default function DesktopLoginView({
  isAuthenticated,
  user,
  clientIdConfigured,
  onGoogleLogin,
}: DesktopLoginViewProps) {
  return (
    <div className="mx-auto hidden w-full max-w-6xl overflow-hidden rounded-[28px] border border-primary/10 bg-white shadow-[0_24px_80px_-32px_rgba(34,66,72,0.28)] lg:grid lg:min-h-[660px] lg:grid-cols-[0.88fr_1.12fr]">
      <section className="flex items-center px-6 py-10 sm:px-12 lg:px-16 lg:py-14">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8">
            <Link href="/" className="mb-3 inline-flex items-center gap-2.5">
              <span className="text-base font-bold tracking-tight text-primary">
                Moments Base
              </span>
            </Link>
            <h1 className="text-3xl font-bold tracking-[-0.04em] text-slate-950 sm:text-[34px]">
              다시 오신 것을 환영해요 :)
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              로그인하고 고객의 모든 순간을 한곳에서 관리하세요.
            </p>
          </div>

          {isAuthenticated && (
            <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-slate-700">
              <div className="mb-1 flex items-center gap-2 font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                이미 로그인되어 있습니다
              </div>
              <p className="mb-3 text-slate-500">
                <strong className="text-slate-800">
                  {user?.name || "사용자"}
                </strong>
                님으로 로그인 중입니다.
              </p>
              <Link
                href="/dashboard/home"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2.5 font-semibold text-white transition-colors hover:bg-primary/90"
              >
                대시보드로 이동
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {false && !clientIdConfigured && (
            <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              <div className="flex items-center gap-1.5 font-medium">
                <AlertCircle className="h-4 w-4" />
                Google Client ID 설정이 필요합니다
              </div>
            </div>
          )}

          {!isAuthenticated && (
            <GoogleSignInButton handleGoogleLogin={onGoogleLogin} />
          )}

          <p className="mt-6 text-center text-[11px] leading-5 text-slate-400">
            로그인하면 Moments Base의{` `}
            <Link
              href="/terms"
              className="underline underline-offset-2 hover:text-primary"
            >
              이용약관
            </Link>
            과{` `}
            <Link
              href="/privacy"
              className="underline underline-offset-2 hover:text-primary"
            >
              개인정보 처리방침
            </Link>
            에 동의하게 됩니다.
          </p>
        </div>
      </section>

      <section className="relative hidden overflow-hidden border-l border-primary/10 bg-white p-8 lg:flex lg:items-center lg:justify-center xl:p-12">
        <div className="relative flex h-full w-full items-center justify-center">
          <Image
            src={signinCharacter}
            alt="Moments Base 세일즈 캐릭터"
            width={560}
            height={560}
            priority
            className="relative h-auto w-full max-w-[420px] object-contain drop-shadow-[0_28px_28px_rgba(34,66,72,0.16)]"
          />
        </div>
      </section>
    </div>
  );
}
