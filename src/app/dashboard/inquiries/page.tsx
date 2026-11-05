"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Building2,
  CalendarDays,
  ChevronRight,
  Inbox,
  LoaderCircle,
  Mail,
  MessageSquareText,
  RefreshCw,
  Search,
  Tag,
  Trash2,
  UserRound,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { apiCaller } from "@/lib/apiCaller";
import { cn } from "@/lib/utils";
import type { ContactData, ContactResponse } from "@/types/contact";

function getText(data: ContactData | undefined, keys: string[], fallback = "-") {
  for (const key of keys) {
    const value = data?.[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return fallback;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<ContactResponse[]>([]);
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("전체");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadInquiries = useCallback(async () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const response = await apiCaller.get<ContactResponse[]>("/api/contacts");
      setInquiries(response);
      setSelectedId((current) => current ?? response[0]?.id ?? null);
    } catch {
      setLoadError("문의 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => void loadInquiries());
  }, [loadInquiries]);

  const sources = useMemo(
    () => ["전체", ...Array.from(new Set(inquiries.map((item) => item.source)))],
    [inquiries],
  );

  const filteredInquiries = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return inquiries.filter((inquiry) => {
      const name = getText(inquiry.customer, ["name", "customerName"]);
      const email = getText(inquiry.customer, ["email"]);
      const company = getText(inquiry.customer, ["company", "companyName"]);
      const subject = getText(inquiry.metadata, ["subject", "title"], inquiry.content);
      const matchesSource = source === "전체" || inquiry.source === source;
      const matchesQuery =
        !keyword ||
        [subject, inquiry.content, name, email, company, inquiry.externalId, inquiry.id]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(keyword);

      return matchesSource && matchesQuery;
    });
  }, [inquiries, query, source]);

  const selectedInquiry =
    filteredInquiries.find((inquiry) => inquiry.id === selectedId) ??
    filteredInquiries[0] ??
    null;

  async function deleteInquiry(inquiry: ContactResponse) {
    if (!window.confirm("선택한 문의를 삭제할까요? 이 작업은 되돌릴 수 없습니다.")) {
      return;
    }

    setDeletingId(inquiry.id);
    try {
      await apiCaller.delete(`/api/contacts/${inquiry.id}`);
      setInquiries((current) => current.filter((item) => item.id !== inquiry.id));
      setSelectedId(null);
    } catch {
      setLoadError("문의를 삭제하지 못했습니다.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="secondary" className="mb-2.5 rounded-full px-2.5 py-1">
            <Inbox className="size-3.5" /> Contact API
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">문의 내역</h2>
          <p className="mt-2 text-xs leading-6 text-brand-teal/60 sm:text-sm">
            연동된 채널에서 수집된 문의를 조회하고 상세 내용을 확인하세요.
          </p>
        </div>
        <div className="rounded-xl border border-brand-teal/10 bg-white px-5 py-3 shadow-[var(--shadow-card)]">
          <p className="text-[10px] font-semibold text-brand-teal/45">전체 문의</p>
          <p className="mt-0.5 text-lg font-bold text-brand-deep">{inquiries.length}</p>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-brand-teal/10 bg-white shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-3 border-b border-brand-teal/10 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-brand-teal/35" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="내용, 고객명, 이메일로 검색"
              aria-label="문의 검색"
              className="h-10 w-full rounded-xl border border-brand-teal/12 bg-slate-50/60 pr-3.5 pl-10 text-xs text-brand-deep outline-none placeholder:text-brand-teal/35 focus:border-brand-cyan focus:bg-white focus:ring-3 focus:ring-brand-cyan/10"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {sources.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSource(item)}
                className={cn(
                  "h-8 shrink-0 rounded-lg px-3 text-[11px] font-semibold transition-colors",
                  source === item
                    ? "bg-brand-deep text-white"
                    : "bg-brand-cyan/[0.06] text-brand-teal/60 hover:bg-brand-cyan/12 hover:text-brand-deep",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loadError && (
          <div className="flex items-center justify-between gap-4 border-b border-red-100 bg-red-50 px-5 py-3">
            <p className="text-[11px] font-semibold text-red-700">{loadError}</p>
            <Button variant="outline" size="sm" onClick={() => void loadInquiries()}>
              <RefreshCw /> 다시 시도
            </Button>
          </div>
        )}

        <div className="grid min-h-[36rem] xl:grid-cols-[minmax(0,1fr)_25rem]">
          <div className="min-w-0 xl:border-r xl:border-brand-teal/10">
            <div className="hidden grid-cols-[7rem_minmax(13rem,1fr)_8rem_8rem_2rem] gap-4 border-b border-brand-teal/8 bg-slate-50/70 px-5 py-3 text-[10px] font-bold tracking-wide text-brand-teal/40 uppercase md:grid">
              <span>채널</span><span>문의 내용</span><span>문의자</span><span>접수 일시</span><span />
            </div>

            {isLoading ? (
              <div className="flex min-h-80 items-center justify-center text-brand-teal/45">
                <LoaderCircle className="mr-2 size-4 animate-spin" />
                <span className="text-xs">문의를 불러오는 중...</span>
              </div>
            ) : filteredInquiries.length > 0 ? (
              <div className="divide-y divide-brand-teal/8">
                {filteredInquiries.map((inquiry) => {
                  const isSelected = inquiry.id === selectedInquiry?.id;
                  const name = getText(inquiry.customer, ["name", "customerName"], "이름 없음");
                  const company = getText(inquiry.customer, ["company", "companyName"], "");
                  const subject = getText(inquiry.metadata, ["subject", "title"], inquiry.content);

                  return (
                    <button
                      key={inquiry.id}
                      type="button"
                      onClick={() => setSelectedId(inquiry.id)}
                      className={cn(
                        "grid w-full gap-3 px-5 py-4 text-left transition-colors md:grid-cols-[7rem_minmax(13rem,1fr)_8rem_8rem_2rem] md:items-center md:gap-4",
                        isSelected ? "bg-brand-cyan/[0.07]" : "hover:bg-brand-cyan/[0.035]",
                      )}
                    >
                      <Badge variant="secondary" className="rounded-full">{inquiry.source}</Badge>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-bold text-brand-deep">{subject}</span>
                        <span className="mt-1 block truncate text-[11px] text-brand-teal/45">{inquiry.externalId || inquiry.id}</span>
                      </span>
                      <span className="text-[11px] text-brand-teal/65">
                        <span className="block font-semibold text-brand-deep/80">{name}</span>
                        {company && <span className="mt-0.5 block truncate text-brand-teal/40">{company}</span>}
                      </span>
                      <span className="text-[11px] leading-5 text-brand-teal/50">{formatDate(inquiry.createdAt)}</span>
                      <ChevronRight className={cn("hidden size-4 md:block", isSelected ? "text-brand-cyan" : "text-brand-teal/25")} />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex min-h-80 flex-col items-center justify-center px-6 text-center">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-cyan/8 text-brand-teal/45"><Search className="size-5" /></span>
                <p className="mt-4 text-sm font-bold text-brand-deep">표시할 문의가 없습니다</p>
                <p className="mt-1 text-[11px] text-brand-teal/45">검색어나 채널 필터를 변경해 보세요.</p>
              </div>
            )}
          </div>

          <aside className="border-t border-brand-teal/10 bg-slate-50/45 xl:border-t-0">
            {selectedInquiry ? (
              <div className="sticky top-20 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.12em] text-brand-teal/40 uppercase">문의 상세</p>
                    <h3 className="mt-2 text-sm font-bold leading-6 text-brand-deep">
                      {getText(selectedInquiry.metadata, ["subject", "title"], selectedInquiry.content)}
                    </h3>
                  </div>
                  <Badge variant="secondary" className="rounded-full">{selectedInquiry.source}</Badge>
                </div>

                <div className="mt-5 rounded-xl border border-brand-teal/10 bg-white p-4">
                  <dl className="space-y-3.5 text-[11px]">
                    <Detail icon={UserRound} label="문의자" value={getText(selectedInquiry.customer, ["name", "customerName"])} />
                    <Detail icon={Building2} label="회사" value={getText(selectedInquiry.customer, ["company", "companyName"])} />
                    <Detail icon={Mail} label="이메일" value={getText(selectedInquiry.customer, ["email"])} />
                    <Detail icon={Tag} label="외부 문의 ID" value={selectedInquiry.externalId || "-"} />
                    <Detail icon={CalendarDays} label="접수 일시" value={formatDate(selectedInquiry.createdAt)} />
                  </dl>
                </div>

                <div className="mt-4">
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-bold text-brand-deep"><MessageSquareText className="size-4 text-brand-cyan" /> 문의 내용</div>
                  <p className="whitespace-pre-wrap rounded-xl border border-brand-teal/10 bg-white p-4 text-[11px] leading-5.5 text-brand-teal/70">{selectedInquiry.content}</p>
                </div>

                <Button
                  variant="outline"
                  className="mt-5 w-full rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700"
                  disabled={deletingId === selectedInquiry.id}
                  onClick={() => void deleteInquiry(selectedInquiry)}
                >
                  {deletingId === selectedInquiry.id ? <LoaderCircle className="animate-spin" /> : <Trash2 />}
                  문의 삭제
                </Button>
              </div>
            ) : (
              <div className="flex min-h-80 items-center justify-center px-6 text-center text-[11px] text-brand-teal/40">문의를 선택하면 상세 정보가 표시됩니다.</div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof UserRound;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="size-4 shrink-0 text-brand-cyan" />
      <div className="min-w-0">
        <dt className="text-brand-teal/40">{label}</dt>
        <dd className="mt-0.5 truncate font-semibold text-brand-deep">{value}</dd>
      </div>
    </div>
  );
}
