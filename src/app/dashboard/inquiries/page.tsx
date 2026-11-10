"use client";

import {
  ChevronRight,
  LoaderCircle,
  RefreshCw,
  Search,
} from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ContactData } from "@/types/contact";
import { getContactText, useInquiries } from "./_hook/useInquiries";
import type { InquirySortKey } from "./_hook/useInquiries";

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
  const {
    query,
    setQuery,
    source,
    setSource,
    status,
    setStatus,
    statusCounts,
    sortKey,
    sortDirection,
    toggleSort,
    setSelectedId,
    isLoading,
    loadError,
    detailError,
    detailLoading,
    sources,
    filteredInquiries,
    selectedInquiry,
    loadInquiries,
  } = useInquiries();

  const statusFilters = [
    { value: "ALL", label: "전체 문의", count: statusCounts.ALL },
    { value: "PENDING", label: "접수 대기", count: statusCounts.PENDING },
    { value: "IN_PROGRESS", label: "처리 중", count: statusCounts.IN_PROGRESS },
    { value: "COMPLETED", label: "처리 완료", count: statusCounts.COMPLETED },
  ] as const;

  return (
    <div className="w-full">
      <div className="mb-7">
        <div>
          <Badge variant="secondary" className="mb-2.5 rounded-full px-2.5 py-1">
            Contact API
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">문의 내역</h2>
          <p className="mt-2 text-xs leading-6 text-brand-teal/60 sm:text-sm">
            연동된 채널에서 수집된 문의를 조회하고 상세 내용을 확인하세요.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {statusFilters.map((item) => {
            const isSelected = status === item.value;

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setStatus(item.value)}
                aria-pressed={isSelected}
                className={cn(
                  "rounded-xl border px-5 py-3 text-left shadow-[var(--shadow-card)] transition-colors",
                  isSelected
                    ? "border-brand-deep bg-brand-deep text-white"
                    : "border-brand-teal/10 bg-white hover:border-brand-cyan/35 hover:bg-brand-cyan/[0.035]",
                )}
              >
                <span className={cn("block text-mini font-semibold", isSelected ? "text-white/65" : "text-brand-teal/45")}>
                  {item.label}
                </span>
                <span className={cn("mt-0.5 block text-lg font-bold", isSelected ? "text-white" : "text-brand-deep")}>
                  {item.count}
                </span>
              </button>
            );
          })}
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
                  "h-8 shrink-0 rounded-lg px-3 text-mini font-semibold transition-colors",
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
            <p className="text-mini font-semibold text-red-700">{loadError}</p>
            <Button variant="outline" size="sm" onClick={() => void loadInquiries()}>
              <RefreshCw /> 다시 시도
            </Button>
          </div>
        )}

        <div className="grid min-h-[36rem] 2xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0 2xl:border-r 2xl:border-brand-teal/10">
            <div role="row" className="hidden grid-cols-[6rem_minmax(15rem,1fr)_7rem_7.5rem_1.5rem] gap-3 border-b border-brand-teal/8 bg-slate-50/70 px-5 py-3 text-mini font-bold tracking-wide text-brand-teal/40 uppercase md:grid">
              <SortableHeader label="채널" field="source" activeField={sortKey} direction={sortDirection} onSort={toggleSort} />
              <SortableHeader label="문의 내용" field="subject" activeField={sortKey} direction={sortDirection} onSort={toggleSort} />
              <SortableHeader label="문의자" field="requester" activeField={sortKey} direction={sortDirection} onSort={toggleSort} />
              <SortableHeader label="접수 일시" field="createdAt" activeField={sortKey} direction={sortDirection} onSort={toggleSort} />
              <span role="columnheader" />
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
                  const name = getContactText(inquiry.customer, ["name", "customerName"], "이름 없음");
                  const company = getContactText(inquiry.customer, ["company", "companyName"], "");
                  const subject = getContactText(inquiry.metadata, ["subject", "title"], inquiry.content);

                  return (
                    <button
                      key={inquiry.id}
                      type="button"
                      onClick={() => setSelectedId(inquiry.id)}
                      className={cn(
                        "grid w-full gap-3 px-5 py-4 text-left transition-colors md:grid-cols-[6rem_minmax(15rem,1fr)_7rem_7.5rem_1.5rem] md:items-center",
                        isSelected ? "bg-brand-cyan/[0.07]" : "hover:bg-brand-cyan/[0.035]",
                      )}
                    >
                      <Badge
                        variant="secondary"
                        className="block max-w-full truncate rounded-full"
                        title={inquiry.source}
                      >
                        {inquiry.source}
                      </Badge>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-bold text-brand-deep">{subject}</span>
                        <span className="mt-1 block truncate text-mini text-brand-teal/45">{inquiry.externalId || inquiry.id}</span>
                      </span>
                      <span className="text-mini text-brand-teal/65">
                        <span className="block font-semibold text-brand-deep/80">{name}</span>
                        {company && <span className="mt-0.5 block truncate text-brand-teal/40">{company}</span>}
                      </span>
                      <span className="text-mini leading-5 text-brand-teal/50">{formatDate(inquiry.createdAt)}</span>
                      <ChevronRight className={cn("hidden size-4 md:block", isSelected ? "text-brand-cyan" : "text-brand-teal/25")} />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex min-h-80 flex-col items-center justify-center px-6 text-center">
                <p className="text-sm font-bold text-brand-deep">표시할 문의가 없습니다</p>
                <p className="mt-1 text-mini text-brand-teal/45">검색어나 채널 필터를 변경해 보세요.</p>
              </div>
            )}
          </div>

          <aside className="border-t border-brand-teal/10 bg-slate-50/45 2xl:border-t-0">
            {detailLoading ? (
              <p className="p-6 text-xs text-brand-teal">문의 상세를 불러오는 중...</p>
            ) : detailError ? (
              <div className="p-6"><p role="alert" className="text-xs text-red-600">{detailError}</p><Button variant="outline" className="mt-3" onClick={() => void loadInquiries()}>다시 시도</Button></div>
            ) : selectedInquiry ? (
              <div className="sticky top-20 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-mini font-bold tracking-[0.12em] text-brand-teal/40 uppercase">문의 상세</p>
                    <h3 className="mt-2 text-sm font-bold leading-6 text-brand-deep">
                      {getContactText(selectedInquiry.metadata, ["subject", "title"], selectedInquiry.content)}
                    </h3>
                  </div>
                  <Badge variant="secondary" className="rounded-full">{selectedInquiry.source}</Badge>
                </div>

                <div className="mt-5 rounded-xl border border-brand-teal/10 bg-white p-4">
                  <div className="mb-3 text-mini font-bold text-brand-deep">기본 정보</div>
                  <dl className="grid gap-3.5 text-mini sm:grid-cols-2 2xl:grid-cols-1">
                    <Detail label="채널 (source)" value={selectedInquiry.source} />
                    <Detail label="외부 문의 ID (externalId)" value={selectedInquiry.externalId || "-"} />
                    <Detail
                      label="상태 (status)"
                      value={`${{ PENDING: "접수 대기", IN_PROGRESS: "처리 중", COMPLETED: "처리 완료" }[selectedInquiry.status]} (${selectedInquiry.status})`}
                    />
                  </dl>
                </div>

                <div className="mt-4">
                  <div className="mb-2 text-mini font-bold text-brand-deep">문의 내용 (content)</div>
                  <p className="whitespace-pre-wrap rounded-xl border border-brand-teal/10 bg-white p-4 text-mini leading-5.5 text-brand-teal/70">{selectedInquiry.content}</p>
                </div>

                <DataSection label="고객 정보 (customer)" data={selectedInquiry.customer} mode="fields" />
                <DataSection label="메타데이터 (metadata)" data={selectedInquiry.metadata} mode="fields" />
                <DataSection label="원본 데이터 (rawData)" data={selectedInquiry.rawData} mode="json" />
              </div>
            ) : (
              <div className="flex min-h-80 items-center justify-center px-6 text-center text-mini text-brand-teal/40">문의를 선택하면 상세 정보가 표시됩니다.</div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-brand-teal/40">{label}</dt>
      <dd className="mt-0.5 break-all font-semibold text-brand-deep">{value}</dd>
    </div>
  );
}

function SortableHeader({
  label,
  field,
  activeField,
  direction,
  onSort,
}: {
  label: string;
  field: InquirySortKey;
  activeField: InquirySortKey;
  direction: "asc" | "desc";
  onSort: (field: InquirySortKey) => void;
}) {
  const isActive = field === activeField;
  const ariaSort = isActive
    ? direction === "asc" ? "ascending" : "descending"
    : "none";

  return (
    <span role="columnheader" aria-sort={ariaSort}>
      <button
        type="button"
        onClick={() => onSort(field)}
        className={cn(
          "flex items-center gap-1.5 transition-colors hover:text-brand-deep",
          isActive && "text-brand-deep",
        )}
      >
        <span>{label}</span>
        <span className={cn("text-mini leading-none", !isActive && "opacity-45")} aria-hidden="true">
          {isActive ? direction === "asc" ? "↑" : "↓" : "↕"}
        </span>
      </button>
    </span>
  );
}

function DataSection({
  label,
  data,
  mode,
}: {
  label: string;
  data: ContactData | undefined;
  mode: "fields" | "json";
}) {
  const fieldCount = Object.keys(data ?? {}).length;

  return (
    <details className="group mt-4 overflow-hidden rounded-xl border border-brand-teal/10 bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-mini font-bold text-brand-deep transition-colors hover:bg-brand-cyan/[0.035] [&::-webkit-details-marker]:hidden">
        <span>{label}</span>
        <span className="flex items-center gap-2 text-brand-teal/40">
          <span>{fieldCount}개 필드</span>
          <ChevronRight className="size-4 transition-transform group-open:rotate-90" aria-hidden="true" />
        </span>
      </summary>
      {mode === "fields" ? (
        <DataFields data={data ?? {}} />
      ) : (
        <pre className="whitespace-pre-wrap break-all border-t border-brand-teal/10 bg-slate-50/45 p-4 text-mini leading-5.5 text-brand-teal/70">
          {JSON.stringify(data ?? {}, null, 2)}
        </pre>
      )}
    </details>
  );
}

function DataFields({ data, nested = false }: { data: ContactData; nested?: boolean }) {
  const entries = Object.entries(data);

  if (entries.length === 0) {
    return <p className="border-t border-brand-teal/10 bg-slate-50/45 p-4 text-mini text-brand-teal/45">표시할 데이터가 없습니다.</p>;
  }

  return (
    <dl className={cn(
      "divide-y divide-brand-teal/8 bg-slate-50/45 px-4",
      nested ? "mt-2 rounded-lg border border-brand-teal/10 bg-white px-3" : "border-t border-brand-teal/10",
    )}>
      {entries.map(([key, value]) => (
        <div key={key} className="py-3">
          <dt className="text-mini font-semibold text-brand-teal/45">{key}</dt>
          <dd className="mt-1 break-all text-mini leading-5.5 text-brand-deep">
            <DataValue value={value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function DataValue({ value }: { value: unknown }) {
  if (value === null || value === undefined || value === "") return <span>-</span>;

  if (Array.isArray(value)) {
    if (value.length === 0) return <span>표시할 데이터가 없습니다.</span>;

    return (
      <ol className="space-y-2">
        {value.map((item, index) => (
          <li key={index} className="rounded-lg border border-brand-teal/10 bg-white p-2.5">
            <DataValue value={item} />
          </li>
        ))}
      </ol>
    );
  }

  if (typeof value === "object") {
    return <DataFields data={value as ContactData} nested />;
  }

  return <span>{String(value)}</span>;
}
