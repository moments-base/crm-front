"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageSquareReply,
  MoreHorizontal,
  UsersRound,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const conversations = [
  {
    company: "오브젝트랩",
    subject: "도입 일정 문의",
    status: "답장 도착",
    active: true,
  },
  {
    company: "스튜디오 모먼트",
    subject: "제안서 전달",
    status: "발송 완료",
    active: false,
  },
  {
    company: "브라이트웍스",
    subject: "미팅 후속 안내",
    status: "후속 필요",
    active: false,
  },
];

export function LandingHero() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative overflow-hidden px-5 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-accent/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-highlight/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <div className="text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-3.5 py-2 text-xs font-bold text-primary shadow-sm shadow-primary/5">
            <span className="h-2 w-2 rounded-full bg-highlight" />
            1인 사업자와 소규모 영업팀을 위한 이메일 영업 관리
          </div>

          <h1 className="text-[2.25rem] font-extrabold leading-[1.16] tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-[3.45rem]">
            영업 메일을 보냈다면,
            <br />
            이제 <span className="text-primary">답장을 관리할</span>
            <br className="hidden sm:block" /> 차례입니다.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-600 sm:text-base lg:mx-0">
            누구에게 보냈는지, 누가 답장했는지, 어떤 고객과 영업 중인지. Gmail과
            연결해 한곳에서 관리하세요.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href={isAuthenticated ? "/dashboard/home" : "/login"}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto"
            >
              무료로 시작하기
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              Gmail 연동으로 시작
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-2xl">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/15 via-transparent to-highlight/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-2xl shadow-primary/15">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="h-2.5 w-2.5 rounded-full bg-highlight" />
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500">
                데모 화면
              </span>
            </div>

            <div className="grid min-h-[390px] sm:grid-cols-[0.9fr_1.1fr]">
              <div className="border-b border-slate-100 bg-slate-50/70 p-4 sm:border-b-0 sm:border-r sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400">
                      영업 메일
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold text-slate-900">
                      답장함
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                </div>

                <div className="space-y-2">
                  {conversations.map((item) => (
                    <div
                      key={item.company}
                      className={`rounded-xl border p-3 ${item.active ? "border-primary/20 bg-white shadow-sm" : "border-transparent bg-white/60"}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-slate-900">
                            {item.company}
                          </p>
                          <p className="mt-1 truncate text-[11px] text-slate-500">
                            {item.subject}
                          </p>
                        </div>
                        {item.active && (
                          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-highlight" />
                        )}
                      </div>
                      <p
                        className={`mt-2 text-[10px] font-bold ${item.active ? "text-primary" : "text-slate-400"}`}
                      >
                        {item.status}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400">
                      오브젝트랩
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-slate-900">
                      도입 일정 문의
                    </p>
                  </div>
                  <MoreHorizontal className="h-4 w-4 text-slate-400" />
                </div>

                <div className="space-y-3 py-5">
                  <div className="mr-8 rounded-xl rounded-tl-sm bg-slate-100 p-3 text-[11px] leading-5 text-slate-600">
                    보내주신 제안서 확인했습니다. 다음 주 중 간단히 이야기 나눌
                    수 있을까요?
                  </div>
                  <div className="ml-8 rounded-xl rounded-tr-sm bg-primary p-3 text-[11px] leading-5 text-white">
                    네, 가능한 시간을 정리해서 바로 전달드리겠습니다.
                  </div>
                </div>

                <div className="rounded-xl border border-primary/15 bg-primary/[0.04] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <UsersRound className="h-4 w-4 text-primary" />
                      <span className="text-xs font-bold text-slate-900">
                        영업 진행 상태
                      </span>
                    </div>
                    <span className="rounded-full bg-highlight/15 px-2.5 py-1 text-[10px] font-bold text-amber-700">
                      관심 고객
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    {["발송", "답장", "미팅", "계약"].map((step, index) => (
                      <div key={step} className="min-w-0 flex-1">
                        <div
                          className={`h-1.5 rounded-full ${index < 2 ? "bg-accent" : "bg-slate-200"}`}
                        />
                        <p
                          className={`mt-1.5 text-center text-[9px] font-semibold ${index < 2 ? "text-primary" : "text-slate-400"}`}
                        >
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 rounded-xl border border-accent/20 bg-accent/5 p-3 text-[11px] font-semibold text-primary">
                  <MessageSquareReply className="h-4 w-4 text-accent" />
                  답장 확인부터 고객 상태 관리까지 한 화면에서
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
