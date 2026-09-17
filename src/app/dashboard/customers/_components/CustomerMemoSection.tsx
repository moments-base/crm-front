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
    <section aria-labelledby="customer-memo-title" className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquareText className="h-4 w-4 text-foreground/45" />
          <h3 id="customer-memo-title" className="text-xs font-semibold">
            고객 메모
          </h3>
        </div>
        <span className="text-[10px] text-foreground/35">{memos.length}개</span>
      </div>

      <form
        onSubmit={handleCreate}
        className="overflow-hidden rounded-xl border border-primary/10 bg-primary/[0.02] focus-within:border-primary/30"
      >
        <textarea
          value={content}
          maxLength={MAX_MEMO_LENGTH}
          onChange={(event) => setContent(event.target.value)}
          placeholder="상담 내용이나 다음 할 일을 기록하세요."
          aria-label="새 고객 메모"
          className="min-h-24 w-full resize-y bg-transparent px-4 py-3 text-[13px] leading-6 outline-none placeholder:text-foreground/25"
        />
        <div className="flex items-center justify-between border-t border-primary/5 px-3 py-2">
          <span className="text-[10px] tabular-nums text-foreground/35">
            {content.length}/{MAX_MEMO_LENGTH}
          </span>
          <button
            type="submit"
            disabled={isMutating || !content.trim()}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-[11px] font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isMutating ? (
              <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Plus className="h-3.5 w-3.5" />
            )}
            메모 등록
          </button>
        </div>
      </form>

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}

      {isLoading ? (
        <div className="space-y-2" aria-label="메모 불러오는 중">
          <div className="h-20 animate-pulse rounded-lg bg-primary/5" />
          <div className="h-20 animate-pulse rounded-lg bg-primary/5" />
        </div>
      ) : memos.length === 0 ? (
        <div className="rounded-lg border border-dashed border-primary/10 px-4 py-8 text-center">
          <MessageSquareText className="mx-auto h-5 w-5 text-foreground/20" />
          <p className="mt-2 text-xs text-foreground/40">아직 등록된 메모가 없습니다.</p>
        </div>
      ) : (
        <div className="space-y-2">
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
    <article className="rounded-lg border border-primary/10 bg-background p-3.5">
      {isEditing ? (
        <>
          <textarea
            autoFocus
            value={editingContent}
            maxLength={MAX_MEMO_LENGTH}
            onChange={(event) => onEditingContentChange(event.target.value)}
            aria-label="고객 메모 수정"
            className="min-h-20 w-full resize-y rounded-md border border-primary/15 bg-primary/[0.02] p-3 text-[13px] leading-5 outline-none focus:border-primary/30"
          />
          <div className="mt-2 flex justify-end gap-1.5">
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
          <p className="whitespace-pre-wrap break-words text-[13px] leading-5">
            {memo.content}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <time
              dateTime={memo.updatedAt}
              className="text-[10px] text-foreground/35"
            >
              {formatMemoDate(memo.updatedAt)}
              {memo.updatedAt !== memo.createdAt && " · 수정됨"}
            </time>
            <div className="flex gap-1">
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
      className={`grid h-7 w-7 place-items-center rounded-md transition-colors disabled:opacity-30 ${
        danger
          ? "text-foreground/35 hover:bg-red-50 hover:text-red-600"
          : "text-foreground/35 hover:bg-primary/5 hover:text-foreground"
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
