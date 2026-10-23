import type { FormEvent, MouseEvent, RefObject } from "react";
import {
  CircleAlert,
  Code2,
  LoaderCircle,
  MailPlus,
  Plus,
  Send,
  Trash2,
  Users,
  X,
} from "lucide-react";
import GmailComposerField from "./GmailComposerField";

export interface GmailRecipientFormValue {
  name: string;
  email: string;
}

export interface GmailComposerFormValue {
  recipients: GmailRecipientFormValue[];
  cc: string;
  bcc: string;
  subject: string;
  body: string;
  html: boolean;
}

interface GmailComposerDialogProps {
  senderEmail: string | null;
  form: GmailComposerFormValue;
  isSending: boolean;
  errorMessage: string | null;
  dialogRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  onBackdropMouseDown: (event: MouseEvent<HTMLDivElement>) => void;
  onFieldChange: <K extends keyof GmailComposerFormValue>(
    field: K,
    value: GmailComposerFormValue[K],
  ) => void;
  onRecipientChange: (
    index: number,
    field: keyof GmailRecipientFormValue,
    value: string,
  ) => void;
  onAddRecipient: () => void;
  onRemoveRecipient: (index: number) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export default function GmailComposerDialog({
  senderEmail,
  form,
  isSending,
  errorMessage,
  dialogRef,
  onClose,
  onBackdropMouseDown,
  onFieldChange,
  onRecipientChange,
  onAddRecipient,
  onRemoveRecipient,
  onSubmit,
}: GmailComposerDialogProps) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onMouseDown={onBackdropMouseDown}
      role="presentation"
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gmail-composer-title"
        aria-describedby="gmail-composer-description"
        className="flex max-h-[100dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:max-w-3xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-brand-teal/10 px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
              <MailPlus className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <h2
                id="gmail-composer-title"
                className="text-sm font-bold text-brand-deep"
              >
                새 메일 작성
              </h2>
              <p
                id="gmail-composer-description"
                className="mt-0.5 truncate text-mini text-brand-teal/60"
              >
                보내는 사람 {senderEmail || "연결된 Gmail 계정"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSending}
            aria-label="메일 작성 창 닫기"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-deep disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="overflow-y-auto p-5 sm:p-6">
          <fieldset
            disabled={isSending}
            className="space-y-4 disabled:opacity-70"
          >
            <section className="rounded-2xl border border-brand-cyan/20 bg-brand-cyan/[0.035] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-cyan/10 text-brand-cyan">
                    <Users className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-brand-deep">
                      수신자 · {form.recipients.length}명
                    </h3>
                    <p className="mt-1 text-mini leading-4 text-brand-teal/55">
                      입력한 수신자에게 같은 내용을 한 번에 발송합니다.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onAddRecipient}
                  className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-brand-cyan/25 bg-white px-3 text-mini font-bold text-brand-deep transition-colors hover:border-brand-cyan/50 hover:bg-brand-cyan/5"
                >
                  <Plus className="h-3.5 w-3.5" />
                  수신자 추가
                </button>
              </div>

              <div className="mt-4 space-y-2.5">
                {form.recipients.map((recipient, index) => (
                  <div
                    key={index}
                    className="grid gap-2 rounded-xl border border-slate-200/80 bg-white p-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)_36px] sm:items-end"
                  >
                    <label className="block">
                      <span className="mb-1.5 block text-mini font-semibold text-brand-deep">
                        이름
                      </span>
                      <input
                        type="text"
                        value={recipient.name}
                        onChange={(event) =>
                          onRecipientChange(index, "name", event.target.value)
                        }
                        placeholder="홍길동"
                        aria-label={`${index + 1}번째 수신자 이름`}
                        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/15"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-mini font-semibold text-brand-deep">
                        이메일 <span className="font-bold text-red-500">*</span>
                      </span>
                      <input
                        type="email"
                        required
                        value={recipient.email}
                        onChange={(event) =>
                          onRecipientChange(index, "email", event.target.value)
                        }
                        placeholder="customer@example.com"
                        aria-label={`${index + 1}번째 수신자 이메일`}
                        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/15"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => onRemoveRecipient(index)}
                      disabled={form.recipients.length === 1}
                      aria-label={`${index + 1}번째 수신자 삭제`}
                      className="grid h-9 w-9 place-items-center justify-self-end rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30 sm:mb-0.5"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid gap-4 md:grid-cols-2">
              <GmailComposerField
                label="참조 (CC)"
                value={form.cc}
                onChange={(value) => onFieldChange("cc", value)}
                placeholder="cc@example.com"
              />
              <GmailComposerField
                label="숨은 참조 (BCC)"
                value={form.bcc}
                onChange={(value) => onFieldChange("bcc", value)}
                placeholder="bcc@example.com"
              />
            </div>

            <GmailComposerField
              label="제목"
              required
              inputMode="text"
              value={form.subject}
              onChange={(value) => onFieldChange("subject", value)}
              placeholder="메일 제목을 입력하세요."
            />

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-brand-deep">
                내용 <span className="font-bold text-red-500">*</span>
              </span>
              <textarea
                required
                rows={10}
                value={form.body}
                onChange={(event) => onFieldChange("body", event.target.value)}
                placeholder={
                  form.html
                    ? "HTML 내용을 입력하세요."
                    : "메일 내용을 입력하세요."
                }
                className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-xs leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/15"
              />
            </label>

            <label className="flex w-fit cursor-pointer items-center gap-2 text-xs text-brand-teal/75">
              <input
                type="checkbox"
                checked={form.html}
                onChange={(event) =>
                  onFieldChange("html", event.target.checked)
                }
                className="h-4 w-4 rounded border-slate-300 accent-brand-cyan"
              />
              <Code2 className="h-3.5 w-3.5" />
              본문을 HTML로 전송
            </label>
          </fieldset>

          {errorMessage && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs text-red-700"
            >
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
              {errorMessage}
            </div>
          )}

          <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-mini leading-5 text-brand-teal/55">
              첨부파일은 현재 지원하지 않습니다. 전송 전 수신자와 내용을 확인해
              주세요.
            </p>
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-deep px-5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-brand-teal active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSending ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {isSending
                ? "전송 중..."
                : form.recipients.length > 1
                  ? `${form.recipients.length}명에게 메일 보내기`
                  : "메일 보내기"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
