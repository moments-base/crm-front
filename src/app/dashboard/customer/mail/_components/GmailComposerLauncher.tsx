import type { RefObject } from "react";
import { CheckCircle2, MailPlus } from "lucide-react";

interface GmailComposerLauncherProps {
  senderEmail: string | null;
  successMessage: string | null;
  openButtonRef: RefObject<HTMLButtonElement | null>;
  onOpen: () => void;
}

export default function GmailComposerLauncher({
  senderEmail,
  successMessage,
  openButtonRef,
  onOpen,
}: GmailComposerLauncherProps) {
  return (
    <>
      <section className="mt-5 flex flex-col gap-3 rounded-2xl border border-brand-teal/15 bg-white px-5 py-4 shadow-[0_4px_20px_rgba(34,66,72,0.05)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-brand-deep">
            고객에게 메일 보내기
          </h2>
          <p className="mt-1 truncate text-[11px] text-brand-teal/60">
            보내는 사람{" "}
            <span className="font-semibold text-brand-deep">
              {senderEmail || "연결된 Gmail 계정"}
            </span>
          </p>
        </div>
        <button
          ref={openButtonRef}
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-deep px-5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-brand-teal active:scale-95"
        >
          <MailPlus className="h-4 w-4" />
          새 메일 작성
        </button>
      </section>

      {successMessage && (
        <div
          role="status"
          className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs text-emerald-700"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {successMessage}
        </div>
      )}
    </>
  );
}
