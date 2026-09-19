"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  Check,
  LoaderCircle,
  MessageSquareText,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import type { CustomerMemoResponse } from "@/types/customer";
import { useCustomerMemos } from "../_hook/useCustomerMemos";

const MAX_MEMO_LENGTH = 1000;

export default function CustomerMemoSection({
  customerId,
}: {
  customerId: string;
}) {
  const {
    memos,
    isLoading,
    isMutating,
    error,
    createMemo,
    updateMemo,
    deleteMemo,
  } = useCustomerMemos(customerId);
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState("");

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (await createMemo(content)) setContent("");
  };

  const handleUpdate = async (memoId: string) => {
    if (await updateMemo(memoId, editingContent)) {
      setEditingId(null);
      setEditingContent("");
    }
  };

  return (
    <section aria-labelledby="customer-memo-title" className="space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquareText className="h-4 w-4 text-[#325E6A]" />
          <h3 id="customer-memo-title" className="text-xs font-bold text-[#224248]">
            고객 메모 및 상담 일지
          </h3>
        </div>
        <span className="rounded-full bg-[#325E6A]/10 px-2 py-0.5 text-[11px] font-bold text-[#224248]">
          {memos.length}
        </span>
      </div>

      <form
        onSubmit={handleCreate}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all focus-within:border-[#44A1A4]"
      >
        <textarea
          value={content}
          maxLength={MAX_MEMO_LENGTH}
          onChange={(event) => setContent(event.target.value)}
          placeholder="상담 내용, 고객 피드백, 다음 할 일을 기록하세요."
          aria-label="새 고객 메모"
          className="min-h-24 w-full resize-none bg-transparent p-3.5 text-[13px] leading-relaxed text-slate-800 outline-none placeholder:text-slate-400"
        />
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-3.5 py-2.5">
          <span className="text-[11px] tabular-nums text-slate-400">
            {content.length}/{MAX_MEMO_LENGTH}
          </span>
          <button
            type="submit"
            disabled={isMutating || !content.trim()}
            className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-[#224248] px-3.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-[#1a3338] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isMutating ? (
              <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Plus className="h-3.5 w-3.5" />
            )}
            메모 저장
          </button>
        </div>
      </form>

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50/70 p-3 text-xs text-red-700">
          {error}
        </p>
      )}

      {isLoading ? (
        <div className="space-y-2.5" aria-label="메모 불러오는 중">
          <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
        </div>
      ) : memos.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-8 text-center">
          <MessageSquareText className="mx-auto h-5 w-5 text-slate-300" />
          <p className="mt-2 text-xs font-medium text-slate-400">아직 등록된 메모가 없습니다.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {memos.map((memo) => (
            <MemoItem
              key={memo.id}
              memo={memo}
              disabled={isMutating}
              isEditing={editingId === memo.id}
              editingContent={editingContent}
              onEditingContentChange={setEditingContent}
              onEdit={() => {
                setEditingId(memo.id);
                setEditingContent(memo.content);
              }}
              onCancel={() => {
                setEditingId(null);
                setEditingContent("");
              }}
              onSave={() => void handleUpdate(memo.id)}
              onDelete={() => void deleteMemo(memo.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

interface MemoItemProps {
  memo: CustomerMemoResponse;
  disabled: boolean;
  isEditing: boolean;
  editingContent: string;
  onEditingContentChange: (value: string) => void;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  onDelete: () => void;
}

function MemoItem({
  memo,
  disabled,
  isEditing,
  editingContent,
  onEditingContentChange,
  onEdit,
  onCancel,
  onSave,
  onDelete,
}: MemoItemProps) {
  return (
    <article className="group rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 transition-all hover:border-[#325E6A]/30 hover:bg-white hover:shadow-2xs">
      {isEditing ? (
        <>
          <textarea
            autoFocus
            value={editingContent}
            maxLength={MAX_MEMO_LENGTH}
            onChange={(event) => onEditingContentChange(event.target.value)}
            aria-label="고객 메모 수정"
            className="min-h-20 w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-[13px] leading-relaxed text-slate-800 outline-none focus:border-[#44A1A4]"
          />
          <div className="mt-2.5 flex justify-end gap-1.5">
            <IconButton label="수정 취소" onClick={onCancel} disabled={disabled}>
              <X className="h-3.5 w-3.5" />
            </IconButton>
            <IconButton
              label="메모 저장"
              onClick={onSave}
              disabled={disabled || !editingContent.trim()}
            >
              <Check className="h-3.5 w-3.5" />
            </IconButton>
          </div>
        </>
      ) : (
        <>
          <p className="whitespace-pre-wrap break-words text-[13px] leading-relaxed text-slate-800">
            {memo.content}
          </p>
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-400">
            <time dateTime={memo.updatedAt}>
              {formatMemoDate(memo.updatedAt)}
              {memo.updatedAt !== memo.createdAt && " · 수정됨"}
            </time>
            <div className="flex gap-1 opacity-100 sm:opacity-80 sm:group-hover:opacity-100 transition-opacity">
              <IconButton label="메모 수정" onClick={onEdit} disabled={disabled}>
                <Pencil className="h-3.5 w-3.5" />
              </IconButton>
              <IconButton label="메모 삭제" onClick={onDelete} disabled={disabled} danger>
                <Trash2 className="h-3.5 w-3.5" />
              </IconButton>
            </div>
          </div>
        </>
      )}
    </article>
  );
}

function IconButton({
  label,
  children,
  onClick,
  disabled,
  danger = false,
}: {
  label: string;
  children: ReactNode;
  onClick: () => void;
  disabled: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`grid h-7 w-7 place-items-center rounded-lg transition-colors disabled:opacity-30 ${
        danger
          ? "text-slate-400 hover:bg-red-50 hover:text-red-600"
          : "text-slate-400 hover:bg-slate-200/60 hover:text-[#224248]"
      }`}
    >
      {children}
    </button>
  );
}

function formatMemoDate(value: string): string {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
