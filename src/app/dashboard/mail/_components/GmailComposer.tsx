"use client";

import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  Code2,
  LoaderCircle,
  MailPlus,
  Send,
  X,
} from "lucide-react";
import type { GmailSendRequest } from "@/types/mail";
import {
  getGmailMessageErrorMessage,
  sendGmailMessage,
} from "../_lib/gmailMessages";

interface GmailComposerProps {
  senderEmail: string | null;
  onSent?: () => void;
}

interface ComposerForm {
  to: string;
  cc: string;
  bcc: string;
  subject: string;
  body: string;
  html: boolean;
}

type Feedback =
  | { type: "error"; message: string }
  | null;

const EMPTY_FORM: ComposerForm = {
  to: "",
  cc: "",
  bcc: "",
  subject: "",
  body: "",
  html: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseAddresses(value: string) {
  return Array.from(
    new Set(
      value
        .split(/[,;\n]+/)
        .map((address) => address.trim())
        .filter(Boolean),
    ),
  );
}

function findInvalidAddress(fields: string[][]) {
  return fields.flat().find((address) => !EMAIL_PATTERN.test(address));
}

export default function GmailComposer({ senderEmail, onSent }: GmailComposerProps) {
  const [form, setForm] = useState<ComposerForm>(EMPTY_FORM);
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const isSendingRef = useRef(isSending);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    isSendingRef.current = isSending;
  }, [isSending]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLInputElement>("input")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSendingRef.current) {
        setIsOpen(false);
        requestAnimationFrame(() => openButtonRef.current?.focus());
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const openComposer = () => {
    setFeedback(null);
    setSuccessMessage(null);
    setIsOpen(true);
  };

  const closeComposer = () => {
    if (isSending) return;
    setIsOpen(false);
    requestAnimationFrame(() => openButtonRef.current?.focus());
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) closeComposer();
  };

  const updateForm = <K extends keyof ComposerForm>(
    field: K,
    value: ComposerForm[K],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (feedback) setFeedback(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    const to = parseAddresses(form.to);
    const cc = parseAddresses(form.cc);
    const bcc = parseAddresses(form.bcc);
    const invalidAddress = findInvalidAddress([to, cc, bcc]);

    if (to.length === 0) {
      setFeedback({ type: "error", message: "받는 사람을 한 명 이상 입력해 주세요." });
      return;
    }

    if (invalidAddress) {
      setFeedback({
        type: "error",
        message: `이메일 주소 형식을 확인해 주세요: ${invalidAddress}`,
      });
      return;
    }

    const request: GmailSendRequest = {
      to,
      cc,
      bcc,
      subject: form.subject.trim(),
      body: form.body.trim(),
      html: form.html,
    };

    if (!request.subject || !request.body) {
      setFeedback({ type: "error", message: "제목과 내용을 모두 입력해 주세요." });
      return;
    }

    setIsSending(true);
    setFeedback(null);

    try {
      await sendGmailMessage(request);
      setForm(EMPTY_FORM);
      setFeedback(null);
      setSuccessMessage("메일을 성공적으로 보냈습니다.");
      setIsOpen(false);
      requestAnimationFrame(() => openButtonRef.current?.focus());
      onSent?.();
    } catch (error) {
      setFeedback({ type: "error", message: getGmailMessageErrorMessage(error) });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <section className="mt-5 flex flex-col gap-3 rounded-2xl border border-brand-teal/15 bg-white px-5 py-4 shadow-[0_4px_20px_rgba(34,66,72,0.05)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-brand-deep">고객에게 메일 보내기</h2>
          <p className="mt-1 truncate text-[11px] text-brand-teal/60">
            보내는 사람 <span className="font-semibold text-brand-deep">{senderEmail || "연결된 Gmail 계정"}</span>
          </p>
        </div>
        <button
          ref={openButtonRef}
          type="button"
          onClick={openComposer}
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

      {isOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
          onMouseDown={handleBackdropClick}
          role="presentation"
        >
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gmail-composer-title"
            aria-describedby="gmail-composer-description"
            className="flex max-h-[100dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:max-w-2xl sm:rounded-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-brand-teal/10 px-5 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
                  <MailPlus className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <h2 id="gmail-composer-title" className="text-sm font-bold text-brand-deep">새 메일 작성</h2>
                  <p id="gmail-composer-description" className="mt-0.5 truncate text-[11px] text-brand-teal/60">
                    보내는 사람 {senderEmail || "연결된 Gmail 계정"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeComposer}
                disabled={isSending}
                aria-label="메일 작성 창 닫기"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-deep disabled:cursor-not-allowed disabled:opacity-40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="overflow-y-auto p-5 sm:p-6">
              <fieldset disabled={isSending} className="space-y-4 disabled:opacity-70">
                <ComposerField
                  label="받는 사람"
                  required
                  value={form.to}
                  onChange={(value) => updateForm("to", value)}
                  placeholder="customer@example.com"
                  helper="여러 주소는 쉼표, 세미콜론 또는 줄바꿈으로 구분하세요."
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <ComposerField
                    label="참조 (CC)"
                    value={form.cc}
                    onChange={(value) => updateForm("cc", value)}
                    placeholder="cc@example.com"
                  />
                  <ComposerField
                    label="숨은 참조 (BCC)"
                    value={form.bcc}
                    onChange={(value) => updateForm("bcc", value)}
                    placeholder="bcc@example.com"
                  />
                </div>

                <ComposerField
                  label="제목"
                  required
                  value={form.subject}
                  onChange={(value) => updateForm("subject", value)}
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
                    onChange={(event) => updateForm("body", event.target.value)}
                    placeholder={form.html ? "HTML 내용을 입력하세요." : "메일 내용을 입력하세요."}
                    className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-[13px] leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/15"
                  />
                </label>

                <label className="flex w-fit cursor-pointer items-center gap-2 text-xs text-brand-teal/75">
                  <input
                    type="checkbox"
                    checked={form.html}
                    onChange={(event) => updateForm("html", event.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-brand-cyan"
                  />
                  <Code2 className="h-3.5 w-3.5" />
                  본문을 HTML로 전송
                </label>
              </fieldset>

              {feedback && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs text-red-700"
                >
                  <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  {feedback.message}
                </div>
              )}

              <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-5 text-brand-teal/55">
                  첨부파일은 현재 지원하지 않습니다. 전송 전 수신자와 내용을 확인해 주세요.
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
                  {isSending ? "전송 중..." : "메일 보내기"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}

interface ComposerFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helper?: string;
  required?: boolean;
}

function ComposerField({
  label,
  value,
  onChange,
  placeholder,
  helper,
  required = false,
}: ComposerFieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-brand-deep">
        {label} {required && <span className="font-bold text-red-500">*</span>}
      </span>
      <input
        type="text"
        inputMode={label === "제목" ? "text" : "email"}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-[13px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/15"
      />
      {helper && <span className="mt-1.5 block text-[10px] text-brand-teal/50">{helper}</span>}
    </label>
  );
}
