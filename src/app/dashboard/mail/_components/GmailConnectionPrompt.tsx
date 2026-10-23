import { CheckCircle2, LoaderCircle } from "lucide-react";
import GoogleLogo from "./GoogleLogo";

interface GmailConnectionPromptProps {
  isConnecting: boolean;
  onConnect: () => void;
}

const connectionBenefits = [
  "연결한 Gmail 계정으로 메일을 보내고 관리할 수 있어요.",
  "Google 인증 화면에서 사용할 계정과 권한을 직접 확인해요.",
  "원할 때 언제든 연결을 해제할 수 있어요.",
];

export default function GmailConnectionPrompt({
  isConnecting,
  onConnect,
}: GmailConnectionPromptProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-brand-teal/15 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="flex min-h-[380px] flex-col items-center justify-center px-6 py-12 text-center sm:px-10">
        <span className="grid h-16 w-16 place-items-center rounded-2xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(34,66,72,0.08)]">
          <GoogleLogo className="h-8 w-8" />
        </span>

        <p className="mt-6 text-xs font-bold text-brand-cyan">
          GMAIL 연결 필요
        </p>
        <h2 className="mt-2 text-xl font-extrabold tracking-tight text-brand-deep sm:text-2xl">
          Gmail 계정을 연결해 주세요
        </h2>
        <p className="mt-3 max-w-md text-sm leading-6 text-brand-teal/65">
          이메일 기능을 사용하려면 먼저 Google 계정 연결이 필요합니다. 연결 후
          바로 메일을 작성할 수 있어요.
        </p>

        <button
          type="button"
          onClick={onConnect}
          disabled={isConnecting}
          className="mt-7 inline-flex h-12 min-w-52 items-center justify-center gap-2.5 rounded-xl bg-brand-deep px-6 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-teal active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isConnecting ? (
            <LoaderCircle className="h-4.5 w-4.5 animate-spin" />
          ) : (
            <GoogleLogo className="h-4.5 w-4.5" />
          )}
          {isConnecting
            ? "Google 인증 화면 여는 중..."
            : "Google 계정 연결하기"}
        </button>
      </div>

      <div className="grid gap-3 border-t border-brand-teal/10 bg-brand-cyan/[0.035] px-6 py-5 sm:grid-cols-3 sm:px-8">
        {connectionBenefits.map((benefit) => (
          <div
            key={benefit}
            className="flex items-start gap-2 text-mini leading-5 text-brand-teal/70"
          >
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-cyan" />
            <span>{benefit}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
