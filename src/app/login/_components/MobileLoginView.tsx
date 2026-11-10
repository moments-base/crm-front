import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import signinCharacter from "../../../../public/charactor/signin-charactor.png";
import GoogleSignInButton from "./GoogleSignInButton";
import { HeroDots } from "../../_components/landing/HeroDots";

interface MobileLoginViewProps {
  isAuthenticated: boolean;
  onGoogleLogin: () => void;
}

export default function MobileLoginView({
  isAuthenticated,
  onGoogleLogin,
}: MobileLoginViewProps) {
  return (
    <section className="flex min-h-svh flex-col px-5 pb-6 pt-8 lg:hidden">
      <Link href="/" aria-label="홈으로 이동">
        <HeroDots />
      </Link>

      <div className="flex flex-1 flex-col items-center justify-center pb-8 text-center">
        <Image
          src={signinCharacter}
          alt="MomentsBase 세일즈 캐릭터"
          width={360}
          height={360}
          priority
          className="mb-6 h-auto w-[min(60vw,240px)] object-contain"
        />
        <h1 className="text-2xl font-extrabold leading-snug tracking-[-0.04em] text-slate-950">
          다시 오신 것을
          <br />
          환영해요 :)
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          고객과의 소중한 순간을 이어가세요.
        </p>
      </div>

      <div className="mx-auto w-full max-w-sm">
        {isAuthenticated ? (
          <Link
            href="/dashboard"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary/90"
          >
            대시보드로 이동
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <GoogleSignInButton handleGoogleLogin={onGoogleLogin} />
        )}

        <p className="mt-4 text-center text-mini leading-5 text-slate-400">
          로그인하면{` `}
          <Link href="/terms" className="underline underline-offset-2">
            이용약관
          </Link>
          과{` `}
          <Link href="/privacy" className="underline underline-offset-2">
            개인정보 처리방침
          </Link>
          에 동의하게 됩니다.
        </p>
      </div>
    </section>
  );
}
