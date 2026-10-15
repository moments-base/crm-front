"use client";

import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  Code2,
  LoaderCircle,
  MailPlus,
  Send,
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
  | { type: "success"; message: string }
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
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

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
      setFeedback({ type: "success", message: "메일을 성공적으로 보냈습니다." });
      onSent?.();
    } catch (error) {
      setFeedback({ type: "error", message: getGmailMessageErrorMessage(error) });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="mt-5 overflow-hidden rounded-2xl border border-brand-teal/15 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="flex flex-col gap-3 border-b border-brand-teal/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
            <MailPlus className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-brand-deep">새 메일 작성</h2>
            <p className="mt-0.5 text-[11px] text-brand-teal/60">
              연결된 Gmail 계정으로 고객에게 메일을 보냅니다.
            </p>
          </div>
        </div>
        <p className="truncate text-[11px] text-brand-teal/55">
          보내는 사람 <span className="font-semibold text-brand-deep">{senderEmail || "연결된 Gmail 계정"}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-6">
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
            role={feedback.type === "error" ? "alert" : "status"}
            className={`mt-4 flex items-start gap-2 rounded-xl border px-3.5 py-3 text-xs ${
              feedback.type === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-700"
            }`}
          >
            {feedback.type === "error" ? (
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            )}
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
