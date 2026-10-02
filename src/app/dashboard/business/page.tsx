"use client";

import { useState, type FormEvent } from "react";
import { LoaderCircle, RefreshCw } from "lucide-react";
import { useTeamProduct } from "./_hook/useTeamProduct";

export default function BusinessPage() {
  const {
    team,
    content,
    setContent,
    isLoading,
    isSaving,
    error,
    loadProduct,
    saveSummary,
  } = useTeamProduct();
  const [savedMessage, setSavedMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!content.trim() || isSaving) return;

    setSavedMessage("");
    const success = await saveSummary(content);

    if (success) {
      setSavedMessage("사업 정보를 저장했습니다.");
    }
  };

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-[1440px]">
        <header className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-primary sm:text-[24px]">
              사업 정보
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 sm:mt-1 sm:text-[13px]">
              팀의 제품과 서비스에 대한 핵심 정보를 기록하세요.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSavedMessage("");
              void loadProduct();
            }}
            disabled={isLoading || !team}
            aria-label="사업 정보 새로고침"
            title="새로고침"
            className="grid h-9 w-9 place-items-center self-end rounded-xl border border-slate-200 bg-white text-primary shadow-2xs transition-colors hover:border-primary/30 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          </button>
        </header>

        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.055)]">
          <form onSubmit={handleSubmit} className="flex min-h-[425px] flex-col p-5 sm:p-6">
            <label htmlFor="business-content" className="sr-only">
              사업 정보
            </label>
            <textarea
              id="business-content"
              value={content}
              onChange={(event) => {
                setContent(event.target.value);
                setSavedMessage("");
              }}
              disabled={!team || isLoading || isSaving}
              placeholder={
                team
                  ? "제품, 서비스, 고객 가치 등 사업 정보를 입력해 주세요."
                  : "팀을 먼저 선택해 주세요."
              }
              className="min-h-72 flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-[13px] leading-6 text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-accent focus:bg-white disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-80"
            />

            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                disabled={!team || isLoading || isSaving || !content.trim()}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-primary/90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isSaving && <LoaderCircle className="h-3.5 w-3.5 animate-spin" />}
                {isSaving ? "저장 중..." : "저장"}
              </button>
            </div>
          </form>
        </section>

        {(error || savedMessage) && (
          <p
            role={error ? "alert" : "status"}
            className={`mt-3 rounded-xl border px-3.5 py-3 text-xs leading-5 ${
              error
                ? "border-red-200 bg-red-50/70 text-red-700"
                : "border-emerald-200 bg-emerald-50/70 text-emerald-700"
            }`}
          >
            {error || savedMessage}
          </p>
        )}
      </main>
    </div>
  );
}
