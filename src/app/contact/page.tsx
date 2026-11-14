"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type {
  ContactCreateRequest,
  ContactInquiryType,
} from "@/types/contact";
import {
  ArrowLeft,
  CheckCircle2,
  Mail,
  MessageCircleQuestion,
  Send,
} from "@/components/ui/icons";

const categories = [
  { label: "서비스 이용", type: "SERVICE_USE" },
  { label: "문의 키·계정", type: "ACCOUNT" },
  { label: "요금제·결제", type: "BILLING" },
  { label: "오류 신고", type: "OTHER" },
  { label: "기타", type: "OTHER" },
] satisfies Array<{ label: string; type: ContactInquiryType }>;

const contactApiBaseUrl = (
  process.env.NEXT_PUBLIC_MOMENTSBASE_CONTACT_API_BASE_URL ||
  "https://api.momentsbase.com"
).replace(/\/$/, "");

const contactKey = process.env.NEXT_PUBLIC_MOMENTSBASE_CONTACT_KEY;

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setSubmitError("");

    try {
      if (!contactKey) {
        throw new Error("Contact key is not configured");
      }

      const url = new URL(`${contactApiBaseUrl}/api/contacts`);
      url.searchParams.set("key", contactKey);

      const payload: ContactCreateRequest = {
        source: "WEBSITE",
        content: String(form.get("message") ?? "").trim(),
        customer: {
          name: String(form.get("name") ?? "").trim(),
          email: String(form.get("email") ?? "").trim(),
        },
        metadata: {
          type: String(form.get("category") ?? "OTHER") as ContactInquiryType,
        },
      };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });

      if (response.status === 402) {
        setSubmitError("문의 저장 한도를 초과했습니다.");
        return;
      }

      if (!response.ok) {
        throw new Error("Contact request failed");
      }
      setIsSubmitted(true);
    } catch {
      setSubmitError("문의 접수에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <main className="min-h-screen bg-background px-5 py-12 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          메인으로 돌아가기
        </Link>
        <div className="mt-10 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <section className="rounded-2xl bg-primary p-7 text-white sm:p-9">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-accent">
              <MessageCircleQuestion className="size-6" />
            </span>
            <p className="mt-8 text-xs font-extrabold uppercase tracking-[.2em] text-accent">
              Contact us
            </p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
              무엇을 도와드릴까요?
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              서비스 이용, 문의 폼 연결, Contact API 연동에 관한 문의를 남겨주세요. 확인 후
              이메일로 답변드리겠습니다.
            </p>
            <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Mail className="size-4 text-accent" />
                이메일 문의
              </div>
              <a
                href="mailto:ministudio1010@gmail.com"
                className="mt-2 block text-sm text-white underline underline-offset-4"
              >
                ministudio1010@gmail.com
              </a>
            </div>
          </section>
          <section className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs sm:p-9">
            {isSubmitted ? (
              <div className="grid min-h-96 place-items-center text-center">
                <div>
                  <CheckCircle2 className="mx-auto size-12 text-accent" />
                  <h2 className="mt-5 text-xl font-extrabold text-slate-900">
                    문의가 접수되었습니다.
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    확인 후 입력해 주신 이메일로 답변드리겠습니다.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-sm font-bold text-primary underline underline-offset-4"
                  >
                    새 문의 작성하기
                  </button>
                </div>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={submitInquiry}>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    문의 남기기
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    입력한 내용은 문의 접수 후 담당자에게 전달됩니다.
                  </p>
                </div>
                <label className="block text-sm font-bold text-slate-700">
                  이름
                  <input
                    name="name"
                    required
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15"
                    placeholder="이름을 입력해 주세요"
                  />
                </label>
                <label className="block text-sm font-bold text-slate-700">
                  답변받을 이메일
                  <input
                    name="email"
                    type="email"
                    required
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15"
                    placeholder="name@example.com"
                  />
                </label>
                <label className="block text-sm font-bold text-slate-700">
                  문의 유형
                  <select
                    name="category"
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15"
                  >
                    {categories.map((category) => (
                      <option key={category.label} value={category.type}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-bold text-slate-700">
                  문의 내용
                  <textarea
                    name="message"
                    required
                    rows={6}
                    className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-3 py-3 text-sm leading-6 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15"
                    placeholder="문의 내용을 자세히 작성해 주세요."
                  />
                </label>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white transition hover:bg-primary/90"
                >
                  <Send className="size-4" />
                  {isSubmitting ? "문의 접수 중..." : "문의 보내기"}
                </button>
                {submitError && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {submitError}
                  </p>
                )}
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
