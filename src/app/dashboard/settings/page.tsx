"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Check,
  LoaderCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

const STORAGE_KEY = "dashboard_preferences";

type Preferences = {
  language: "ko" | "en";
  timezone: string;
  inquiryEmail: boolean;
  weeklyDigest: boolean;
};

const defaultPreferences: Preferences = {
  language: "ko",
  timezone: "Asia/Seoul",
  inquiryEmail: true,
  weeklyDigest: false,
};

export default function SettingsPage() {
  const { user } = useAuth();
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [isReady, setIsReady] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setPreferences({ ...defaultPreferences, ...JSON.parse(stored) });
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      } finally {
        setIsReady(true);
      }
    });
  }, []);

  function savePreferences(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    setIsSaved(true);
    window.setTimeout(() => setIsSaved(false), 1800);
  }

  return (
    <div className="w-full">
      <header className="mb-8">
        <Badge variant="secondary" className="mb-3 rounded-full px-2.5 py-1">
          Workspace
        </Badge>
        <h2 className="text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">기본 설정</h2>
        <p className="mt-2 max-w-2xl text-xs leading-6 text-brand-teal/60 sm:text-sm">
          계정 정보를 확인하고 대시보드의 표시 방식과 알림 환경을 설정하세요.
        </p>
        <p className="mt-1 text-[10px] text-brand-teal/40">
          지역 및 알림 설정은 현재 브라우저에 저장됩니다.
        </p>
      </header>

      {!isReady ? (
        <div className="flex min-h-64 items-center justify-center text-brand-teal/45">
          <LoaderCircle className="mr-2 size-4 animate-spin" />
          <span className="text-xs">설정을 불러오는 중...</span>
        </div>
      ) : (
        <form onSubmit={savePreferences} className="space-y-6">
          <Card className="rounded-2xl border-brand-teal/12 shadow-[var(--shadow-card)]">
            <CardHeader className="border-b border-brand-teal/10 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <CardTitle>계정 정보</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
              <label className="text-[11px] font-bold text-brand-deep">
                이름
                <input value={user?.name ?? ""} readOnly className="mt-2 h-11 w-full rounded-xl border border-brand-teal/12 bg-slate-50 px-3.5 text-xs font-medium text-brand-deep outline-none" />
              </label>
              <label className="text-[11px] font-bold text-brand-deep">
                이메일
                <div className="relative mt-2">
                  <input value={user?.email ?? ""} readOnly className="h-11 w-full rounded-xl border border-brand-teal/12 bg-slate-50 px-3.5 text-xs font-medium text-brand-deep outline-none" />
                </div>
              </label>
              <p className="text-[11px] leading-5 text-brand-teal/50 sm:col-span-2">
                계정 정보는 Google 프로필과 연결되어 있습니다.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-brand-teal/12 shadow-[var(--shadow-card)]">
            <CardHeader className="border-b border-brand-teal/10 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <CardTitle>지역 및 표시</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
              <label className="text-[11px] font-bold text-brand-deep">
                언어
                <select value={preferences.language} onChange={(event) => setPreferences((current) => ({ ...current, language: event.target.value as Preferences["language"] }))} className="mt-2 h-11 w-full rounded-xl border border-brand-teal/15 bg-white px-3.5 text-xs text-brand-deep outline-none focus:border-brand-cyan focus:ring-3 focus:ring-brand-cyan/10">
                  <option value="ko">한국어</option>
                  <option value="en">English</option>
                </select>
              </label>
              <label className="text-[11px] font-bold text-brand-deep">
                시간대
                <select value={preferences.timezone} onChange={(event) => setPreferences((current) => ({ ...current, timezone: event.target.value }))} className="mt-2 h-11 w-full rounded-xl border border-brand-teal/15 bg-white px-3.5 text-xs text-brand-deep outline-none focus:border-brand-cyan focus:ring-3 focus:ring-brand-cyan/10">
                  <option value="Asia/Seoul">Asia/Seoul (UTC+09:00)</option>
                  <option value="UTC">UTC (UTC+00:00)</option>
                  <option value="America/New_York">America/New_York</option>
                </select>
              </label>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-brand-teal/12 shadow-[var(--shadow-card)]">
            <CardHeader className="border-b border-brand-teal/10 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <CardTitle>알림</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="divide-y divide-brand-teal/8 p-0">
              <PreferenceToggle
                title="새 문의 이메일 알림"
                description="새 문의가 등록되면 계정 이메일로 알려드립니다."
                checked={preferences.inquiryEmail}
                onChange={(checked) => setPreferences((current) => ({ ...current, inquiryEmail: checked }))}
              />
              <PreferenceToggle
                title="주간 요약"
                description="매주 한 번 문의 활동을 요약해서 받아봅니다."
                checked={preferences.weeklyDigest}
                onChange={(checked) => setPreferences((current) => ({ ...current, weeklyDigest: checked }))}
              />
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/dashboard" className="flex items-center gap-3 rounded-xl border border-brand-teal/10 bg-white p-4 transition-colors hover:border-brand-cyan/30">
                <div><p className="text-xs font-bold text-brand-deep">문의 키 관리</p><p className="mt-1 text-[10px] text-brand-teal/50">키 발급 및 삭제</p></div>
              </Link>
              <Link href="/dashboard/docs" className="flex items-center gap-3 rounded-xl border border-brand-teal/10 bg-white p-4 transition-colors hover:border-brand-cyan/30">
                <div><p className="text-xs font-bold text-brand-deep">API 보안 가이드</p><p className="mt-1 text-[10px] text-brand-teal/50">안전한 키 사용 방법</p></div>
              </Link>
          </div>

          <div className="flex items-center justify-end gap-3">
            {isSaved && <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-cyan"><Check className="size-4" /> 저장되었습니다</span>}
            <Button type="submit" size="lg" className="rounded-xl">변경사항 저장</Button>
          </div>
        </form>
      )}
    </div>
  );
}

function PreferenceToggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-5 px-5 py-5 sm:px-6">
      <div>
        <p className="text-xs font-bold text-brand-deep">{title}</p>
        <p className="mt-1 text-[11px] leading-5 text-brand-teal/55">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-label={title}
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-brand-cyan" : "bg-brand-teal/15"}`}
      >
        <span aria-hidden="true" className={`pointer-events-none absolute top-1 left-1 size-4 rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-5" : "translate-x-0"}`} />
      </button>
    </div>
  );
}
