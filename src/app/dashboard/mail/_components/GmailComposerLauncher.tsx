import type { RefObject } from "react";
import { CheckCircle2, MailPlus } from "lucide-react";

interface GmailComposerLauncherProps {
  successMessage: string | null;
  openButtonRef: RefObject<HTMLButtonElement | null>;
  onOpen: () => void;
}

export default function GmailComposerLauncher({
  successMessage,
  openButtonRef,
  onOpen,
}: GmailComposerLauncherProps) {
  return (
    <>
      <div className="flex flex-col items-end gap-3">
        <button
          ref={openButtonRef}
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-deep px-5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-brand-teal active:scale-95"
        >
          <MailPlus className="h-4 w-4" />새 메일 작성
        </button>
      </div>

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
