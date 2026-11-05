"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Check,
  Clipboard,
  Clock3,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { apiCaller } from "@/lib/apiCaller";
import type {
  ContactKeyCreateRequest,
  ContactKeyCreateResponse,
  ContactKeyResponse,
} from "@/types/contactKey";

function formatDate(value?: string | null) {
  if (!value) return "만료 없음";

  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

export default function DashboardPage() {
  const [keys, setKeys] = useState<ContactKeyResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [createdKey, setCreatedKey] = useState<ContactKeyCreateResponse | null>(null);
  const [isSecretVisible, setIsSecretVisible] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [keyName, setKeyName] = useState("웹사이트 문의 연동");
  const [until, setUntil] = useState("");
  const [formError, setFormError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadKeys = useCallback(async () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const response = await apiCaller.get<ContactKeyResponse[]>("/api/keys");
      setKeys(response);
    } catch {
      setLoadError("문의 키 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => void loadKeys());
  }, [loadKeys]);

  const closeDialog = () => {
    setIsCreateOpen(false);
    setCreatedKey(null);
    setIsSecretVisible(false);
    setIsCopied(false);
    setFormError("");
  };

  async function createKey(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!keyName.trim() || isCreating) return;

    setIsCreating(true);
    setFormError("");

    try {
      const response = await apiCaller.post<
        ContactKeyCreateResponse,
        ContactKeyCreateRequest
      >("/api/keys", {
        name: keyName.trim(),
        until: until ? new Date(`${until}T23:59:59`).toISOString() : null,
      });
      setCreatedKey(response);
      await loadKeys();
    } catch {
      setFormError("문의 키를 발급하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setIsCreating(false);
    }
  }

  async function deleteKey(key: ContactKeyResponse) {
    if (!window.confirm(`‘${key.name}’ 키를 삭제할까요? 이 작업은 되돌릴 수 없습니다.`)) {
      return;
    }

    setDeletingId(key.id);
    try {
      await apiCaller.delete(`/api/keys/${key.id}`);
      setKeys((current) => current.filter((item) => item.id !== key.id));
    } catch {
      setLoadError("문의 키를 삭제하지 못했습니다.");
    } finally {
      setDeletingId(null);
    }
  }

  async function copyKey() {
    if (!createdKey) return;

    try {
      await navigator.clipboard.writeText(createdKey.key);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 1800);
    } catch {
      setIsCopied(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="secondary" className="mb-2 rounded-full px-2.5 py-1">
            <span className="size-1.5 rounded-full bg-brand-cyan" />
            Contact API
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">
            문의 키
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-6 text-brand-teal/60 sm:text-sm">
            외부 채널에서 문의를 안전하게 등록할 수 있는 연동 키를 관리하세요.
          </p>
        </div>
        <Button
          size="lg"
          className="w-full rounded-xl shadow-lg shadow-brand-deep/12 sm:w-auto"
          onClick={() => setIsCreateOpen(true)}
        >
          <Plus /> 새 문의 키 발급
        </Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <Card className="overflow-hidden rounded-2xl border-brand-teal/12 shadow-[var(--shadow-card)]">
          <CardHeader className="flex-row items-start justify-between gap-4 border-b border-brand-teal/10 p-5 sm:p-6">
            <div>
              <CardTitle>발급된 키</CardTitle>
              <CardDescription className="mt-1">
                원본 키는 발급 직후 한 번만 확인할 수 있습니다.
              </CardDescription>
            </div>
            <Badge variant="outline" className="rounded-full">
              {keys.filter((key) => !key.expired).length}개 활성
            </Badge>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex min-h-52 items-center justify-center text-brand-teal/45">
                <LoaderCircle className="mr-2 size-4 animate-spin" />
                <span className="text-xs">키를 불러오는 중...</span>
              </div>
            ) : loadError ? (
              <div className="flex min-h-52 flex-col items-center justify-center px-6 text-center">
                <p className="text-xs font-semibold text-red-600">{loadError}</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={() => void loadKeys()}>
                  <RefreshCw /> 다시 시도
                </Button>
              </div>
            ) : keys.length === 0 ? (
              <div className="flex min-h-52 flex-col items-center justify-center px-6 text-center">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-teal">
                  <KeyRound className="size-5" />
                </span>
                <p className="mt-3 text-xs font-bold text-brand-deep">발급된 문의 키가 없습니다</p>
                <p className="mt-1 text-[11px] text-brand-teal/45">첫 문의 키를 발급해 연동을 시작하세요.</p>
              </div>
            ) : (
              <>
                <div className="hidden grid-cols-[minmax(10rem,1fr)_10rem_8rem_3rem] gap-4 border-b border-brand-teal/8 bg-slate-50/70 px-6 py-3 text-[11px] font-bold tracking-wide text-brand-teal/45 uppercase md:grid">
                  <span>이름</span>
                  <span>생성일</span>
                  <span>만료일</span>
                  <span />
                </div>
                <div className="divide-y divide-brand-teal/8">
                  {keys.map((key) => (
                    <div
                      key={key.id}
                      className="grid gap-4 px-5 py-5 md:grid-cols-[minmax(10rem,1fr)_10rem_8rem_3rem] md:items-center md:px-6"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-teal">
                          <KeyRound className="size-4.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-brand-deep">{key.name}</p>
                          <p className="mt-0.5 truncate font-mono text-[10px] text-brand-teal/40">{key.id}</p>
                        </div>
                      </div>
                      <p className="text-[11px] text-brand-teal/55">{formatDate(key.createdAt)}</p>
                      <div>
                        <Badge variant={key.expired ? "warning" : "secondary"} className="rounded-full">
                          {key.expired ? "만료됨" : formatDate(key.until)}
                        </Badge>
                      </div>
                      <button
                        type="button"
                        onClick={() => void deleteKey(key)}
                        disabled={deletingId === key.id}
                        className="flex size-9 items-center justify-center rounded-lg text-brand-teal/40 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        aria-label={`${key.name} 키 삭제`}
                      >
                        {deletingId === key.id ? <LoaderCircle className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-brand-teal/12 bg-brand-cyan/[0.055] shadow-none">
          <CardHeader className="p-5 pb-0">
            <span className="mb-2 flex size-9 items-center justify-center rounded-xl bg-white text-brand-teal shadow-sm">
              <ShieldCheck className="size-4.5" />
            </span>
            <CardTitle className="text-sm">연동 방법</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-4 text-[11px] leading-5 text-brand-teal/65">
            <p>문의 생성 요청의 <code className="font-mono text-brand-deep">X-Contact-Key</code> 헤더에 발급 키를 넣으세요.</p>
            <p>키는 생성 직후 복사해 서버 환경 변수 등 안전한 곳에 보관하세요.</p>
            <p>사용하지 않는 키는 즉시 삭제하고 새 키로 교체하세요.</p>
          </CardContent>
        </Card>
      </div>

      {isCreateOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-brand-deep/55 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="create-key-title">
          <div className="w-full max-w-lg overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-2xl">
            <div className="flex items-start justify-between border-b border-brand-teal/10 px-6 py-5">
              <div>
                <h3 id="create-key-title" className="text-lg font-bold text-brand-deep">
                  {createdKey ? "문의 키가 발급되었어요" : "새 문의 키 발급"}
                </h3>
                <p className="mt-1 text-[11px] leading-5 text-brand-teal/55">
                  {createdKey ? "아래 키를 지금 복사해 안전하게 보관하세요." : "연동 환경을 알아볼 수 있는 이름을 입력하세요."}
                </p>
              </div>
              <button type="button" onClick={closeDialog} className="flex size-9 items-center justify-center rounded-xl text-brand-teal/45 hover:bg-brand-cyan/8 hover:text-brand-deep" aria-label="창 닫기">
                <X className="size-5" />
              </button>
            </div>

            {createdKey ? (
              <div className="space-y-5 p-6">
                <div className="rounded-xl border border-brand-cyan/20 bg-brand-cyan/[0.06] p-4">
                  <p className="mb-2 text-[11px] font-bold text-brand-teal">{createdKey.name}</p>
                  <div className="flex items-center gap-2">
                    <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap rounded-lg bg-white px-3 py-2.5 font-mono text-[11px] text-brand-deep shadow-sm">
                      {isSecretVisible ? createdKey.key : "••••••••••••••••••••••••••••••••"}
                    </code>
                    <button type="button" onClick={() => setIsSecretVisible((visible) => !visible)} className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-brand-teal shadow-sm hover:text-brand-deep" aria-label={isSecretVisible ? "키 숨기기" : "키 보기"}>
                      {isSecretVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                    <button type="button" onClick={() => void copyKey()} className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white text-brand-teal shadow-sm hover:text-brand-deep" aria-label="키 복사">
                      {isCopied ? <Check className="size-4 text-brand-cyan" /> : <Clipboard className="size-4" />}
                    </button>
                  </div>
                </div>
                <div className="flex gap-3 rounded-xl bg-amber-50 px-4 py-3 text-[11px] leading-5 text-amber-900/75">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-amber" />
                  원본 키는 이 창을 닫은 뒤 다시 확인할 수 없습니다.
                </div>
                <Button size="lg" className="w-full rounded-xl" onClick={closeDialog}>안전하게 보관했어요</Button>
              </div>
            ) : (
              <form className="p-6" onSubmit={createKey}>
                <label htmlFor="key-name" className="text-[11px] font-bold text-brand-deep">키 이름</label>
                <input id="key-name" value={keyName} onChange={(event) => setKeyName(event.target.value)} placeholder="예: 웹사이트 문의 연동" autoFocus className="mt-2 h-11 w-full rounded-xl border border-brand-teal/15 bg-white px-3.5 text-xs text-brand-deep outline-none placeholder:text-brand-teal/30 focus:border-brand-cyan focus:ring-3 focus:ring-brand-cyan/10" />

                <label htmlFor="key-until" className="mt-5 block text-[11px] font-bold text-brand-deep">만료일 <span className="font-normal text-brand-teal/40">(선택)</span></label>
                <div className="relative mt-2">
                  <Clock3 className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-brand-teal/35" />
                  <input id="key-until" type="date" value={until} onChange={(event) => setUntil(event.target.value)} className="h-11 w-full rounded-xl border border-brand-teal/15 bg-white pr-3.5 pl-10 text-xs text-brand-deep outline-none focus:border-brand-cyan focus:ring-3 focus:ring-brand-cyan/10" />
                </div>

                {formError && <p role="alert" className="mt-4 text-[11px] font-semibold text-red-600">{formError}</p>}
                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <Button type="button" variant="ghost" className="rounded-xl" onClick={closeDialog}>취소</Button>
                  <Button type="submit" className="rounded-xl" disabled={!keyName.trim() || isCreating}>
                    {isCreating ? <LoaderCircle className="animate-spin" /> : <KeyRound />}
                    {isCreating ? "발급 중..." : "문의 키 발급하기"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
