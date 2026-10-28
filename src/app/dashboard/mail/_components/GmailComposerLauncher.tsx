import type { RefObject } from "react";
import { MailPlus } from "lucide-react";

interface GmailComposerLauncherProps {
  openButtonRef: RefObject<HTMLButtonElement | null>;
  onOpen: () => void;
}

export default function GmailComposerLauncher({
  openButtonRef,
  onOpen,
}: GmailComposerLauncherProps) {
  return (
    <div className="flex items-end">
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
  );
}
