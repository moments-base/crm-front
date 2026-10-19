"use client";

import { useState, type FormEvent } from "react";
import {
  Building2,
  CheckCircle2,
  FileText,
  Lightbulb,
  LoaderCircle,
} from "lucide-react";
import { useTeamName } from "../_hook/useTeamName";
import { useTeamProduct } from "../_hook/useTeamProduct";

export default function BusinessInformationSection() {
  const {
    content,
    setContent,
    isLoading,
    isSaving,
    error: productError,
    saveSummary,
  } = useTeamProduct();
  const {
    team,
    isSaving: isTeamNameSaving,
    error: teamNameError,
    clearError: clearTeamNameError,
    saveTeamName,
  } = useTeamName();
  const [savedMessage, setSavedMessage] = useState("");
  const error = teamNameError || productError;
  const isSubmitting = isSaving || isTeamNameSaving;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!team || !content.trim() || isSubmitting) return;

    const teamNameInput = event.currentTarget.elements.namedItem("teamName");
    if (!(teamNameInput instanceof HTMLInputElement)) return;

    const teamName = teamNameInput.value.trim();
    if (!teamName) return;

    setSavedMessage("");
    const [isTeamNameSaved, isProductSaved] = await Promise.all([
      saveTeamName(teamName),
      saveSummary(content),
    ]);

    if (isTeamNameSaved && isProductSaved) {
      setSavedMessage("팀명과 사업 정보를 저장했습니다.");
    }
  };

  return (
    <section id="business-information" className="mt-10 scroll-mt-6">
      <div className="mb-5 flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-deep text-white shadow-sm">
          <Building2 className="h-4.5 w-4.5" />
        </span>
        <div>
          <p className="text-[10px] font-bold tracking-wider text-brand-cyan">
            BUSINESS INFORMATION
          </p>
          <h2 className="mt-0.5 text-lg font-bold text-brand-deep">
            비즈니스 정보
          </h2>
          <p className="mt-1 text-xs leading-5 text-brand-teal/65">
            팀 이름과 제품·서비스의 핵심 정보를 기록하고 최신 상태로 유지하세요.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid items-start gap-5 lg:grid-cols-[320px_minmax(0,1fr)]"
      >
        <div className="space-y-4">
          <section className="rounded-2xl border border-brand-teal/15 bg-white p-5 shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-deep text-white shadow-sm">
                <Building2 className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-wider text-brand-cyan">
                  TEAM PROFILE
                </p>
                <h3 className="mt-0.5 text-sm font-bold text-brand-deep">
                  팀 기본 정보
                </h3>
              </div>
            </div>

            <label
              htmlFor="team-name"
              className="mb-1.5 block text-xs font-semibold text-brand-deep"
            >
              팀 이름
            </label>
            <input
              id="team-name"
              name="teamName"
              type="text"
              key={team?.id ?? "no-team"}
              defaultValue={team?.name ?? ""}
              maxLength={50}
              required
              onChange={() => {
                clearTeamNameError();
                setSavedMessage("");
              }}
              disabled={!team || isSubmitting}
              placeholder={
                team ? "팀명을 입력해 주세요." : "팀을 먼저 선택해 주세요."
              }
              className="h-11 w-full rounded-xl border border-brand-teal/20 bg-brand-cyan/5 px-3.5 text-[13px] font-semibold text-brand-deep outline-none transition-all placeholder:font-normal placeholder:text-brand-teal/45 focus:border-brand-cyan focus:bg-white focus:ring-3 focus:ring-brand-cyan/10 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <p className="mt-2 text-[11px] leading-5 text-brand-teal/60">
              사이드바와 고객 관리 화면에 표시되는 팀 이름입니다.
            </p>
          </section>

          <aside className="rounded-2xl border border-brand-cyan/15 bg-brand-cyan/6 p-4">
            <div className="flex gap-2.5">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" />
              <div>
                <h3 className="text-xs font-bold text-brand-deep">작성 가이드</h3>
                <p className="mt-1 text-[11px] leading-5 text-brand-teal/70">
                  주요 제품, 제공 가치, 핵심 고객군과 차별점을 구체적으로
                  작성하면 팀이 비즈니스를 빠르게 이해할 수 있어요.
                </p>
              </div>
            </div>
          </aside>
        </div>

        <section className="overflow-hidden rounded-2xl border border-brand-teal/15 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
          <div className="flex items-center justify-between border-b border-brand-teal/10 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-cyan/12 text-brand-cyan">
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-brand-deep">
                  제품 및 서비스 정보
                </h3>
                <p className="mt-0.5 text-[11px] text-brand-teal/60">
                  팀이 제공하는 가치를 자유롭게 기록하세요.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-medium text-brand-teal/45">
              {content.length.toLocaleString()}자
            </span>
          </div>

          <div className="flex min-h-[430px] flex-col p-4 sm:p-5">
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
              disabled={!team || isLoading || isSubmitting}
              placeholder={
                team
                  ? "예) 누구를 위한 제품인지, 어떤 문제를 해결하는지, 핵심 기능과 차별점은 무엇인지 작성해 주세요."
                  : "팀을 먼저 선택해 주세요."
              }
              className="min-h-80 flex-1 resize-none rounded-xl border border-brand-teal/15 bg-brand-cyan/[0.025] p-4 text-[13px] leading-7 text-brand-deep outline-none transition-all placeholder:text-brand-teal/40 focus:border-brand-cyan focus:bg-white focus:ring-3 focus:ring-brand-cyan/10 disabled:cursor-not-allowed disabled:opacity-50"
            />

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-h-5">
                {(error || savedMessage) && (
                  <p
                    role={error ? "alert" : "status"}
                    className={`flex items-center gap-1.5 text-xs ${error ? "text-red-700" : "text-brand-teal"}`}
                  >
                    {!error && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-cyan" />
                    )}
                    {error || savedMessage}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={
                  !team || isLoading || isSubmitting || !content.trim()
                }
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-brand-deep px-5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-brand-teal active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isSubmitting && (
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                )}
                {isSubmitting ? "저장 중..." : "변경사항 저장"}
              </button>
            </div>
          </div>
        </section>
      </form>
    </section>
  );
}
