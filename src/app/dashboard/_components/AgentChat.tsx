"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Streamdown } from "streamdown";
import "streamdown/styles.css";
import { MessageCircle, Plus, Send, Square, X } from "@/components/ui/icons";
import { streamAgentChat, type AgentMessage } from "@/lib/agentChat";
import { cn } from "@/lib/utils";

type Turn = {
  id: string;
  question: string;
  answer: string;
  status: "pending" | "complete" | "failed";
};

function AgentAvatar({ className }: { className?: string }) {
  return <Image src="/charactor/charactor.png" alt="" width={40} height={40} className={cn("shrink-0 object-cover", className)} />;
}

function readTurns(key: string): Turn[] {
  const value: unknown = JSON.parse(localStorage.getItem(key) || "[]");
  if (!Array.isArray(value)) throw new Error("Invalid conversation");
  return value.filter((turn): turn is Turn =>
    turn && typeof turn.id === "string" && typeof turn.question === "string" &&
    typeof turn.answer === "string" && ["pending", "complete", "failed"].includes(turn.status),
  ).map((turn) => ({ ...turn, status: turn.status === "pending" ? "failed" : turn.status }));
}

export function AgentChat({ userId }: { userId: string }) {
  const storageKey = `momentsbase:agent-chat:v1:${userId}`;
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [storageError, setStorageError] = useState("");
  const controller = useRef<AbortController | null>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Read after hydration; never replace saved history with the initial empty state.
    try { setTurns(readTurns(storageKey)); }
    catch { setStorageError("저장된 대화를 불러오지 못했습니다."); }
    setReady(true);
    return () => controller.current?.abort();
  }, [storageKey]);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(storageKey, JSON.stringify(turns)); }
    catch { setStorageError("브라우저에 대화를 저장하지 못했습니다. 새로고침하면 대화가 사라질 수 있습니다."); }
  }, [ready, storageKey, turns]);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    if (open) bottom.current?.scrollIntoView({ block: "nearest" });
  }, [open, turns, busy]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  async function send(question = draft.trim()) {
    if (!question || controller.current || !ready) return;
    const previousMessages: AgentMessage[] = turns.filter((turn) => turn.status === "complete")
      .flatMap((turn) => [
        { role: "user" as const, content: turn.question },
        { role: "assistant" as const, content: turn.answer },
      ]);
    const id = crypto.randomUUID();
    const request = new AbortController();
    controller.current = request;
    setBusy(true);
    setError("");
    setDraft("");
    setTurns((current) => [...current, { id, question, answer: "", status: "pending" }]);
    try {
      await streamAgentChat(question, previousMessages, request.signal, (delta) => {
        setTurns((current) => current.map((turn) => turn.id === id ? { ...turn, answer: turn.answer + delta } : turn));
      });
      setTurns((current) => current.map((turn) => turn.id === id ? { ...turn, status: "complete" } : turn));
    } catch (cause) {
      setTurns((current) => current.map((turn) => turn.id === id ? { ...turn, status: "failed" } : turn));
      setError(request.signal.aborted ? "답변 생성을 중지했습니다." : cause instanceof Error ? cause.message : "메시지 전송에 실패했습니다.");
    } finally {
      controller.current = null;
      setBusy(false);
    }
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {open && (
        <section id="dashboard-agent-chat" role="dialog" aria-label="모비와 대화하기"
          onKeyDown={(event) => { if (event.key === "Escape") { event.stopPropagation(); close(); } }}
          className="absolute right-0 bottom-18 flex h-[min(38rem,calc(100dvh-7rem))] w-[min(26rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-brand-teal/15 bg-white shadow-2xl shadow-brand-deep/20">
          <header className="flex shrink-0 items-center gap-3 bg-brand-deep px-5 py-4 text-white">
            <AgentAvatar className="size-10 rounded-2xl bg-white" />
            <div className="flex-1"><h2 className="text-sm font-bold">모비와 대화하기</h2><p className="text-mini text-white/65">고객과 문의, 함께 살펴볼까요?</p></div>
            <button type="button" disabled={busy || !turns.length} aria-label="새 대화 시작" title="새 대화 시작"
              className="rounded-lg p-2 hover:bg-white/10 disabled:opacity-30"
              onClick={() => { if (window.confirm("저장된 대화를 지우고 새 대화를 시작할까요?")) { setTurns([]); setError(""); setDraft(""); } }}><Plus className="size-4" /></button>
            <button type="button" onClick={close} aria-label="챗봇 닫기" className="rounded-lg p-2 hover:bg-white/10"><X className="size-4" /></button>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-surface-muted/60 p-5">
            {!turns.length && <div className="py-6">
              <AgentAvatar className="mb-4 size-8 rounded-full border border-brand-teal/10 bg-white" />
              <h3 className="text-lg font-bold text-brand-deep">어떤 도움이 필요하세요?</h3>
              <p className="mt-2 text-xs leading-6 text-brand-teal/70">문의 내용을 정리하고 다음 업무를 준비해 보세요.</p>
              <div className="mt-6 space-y-2">{["최근 문의를 요약해줘", "아직 처리하지 않은 문의를 알려줘"].map((question) =>
                <button key={question} type="button" disabled={!ready} onClick={() => void send(question)} className="block w-full rounded-xl border border-brand-teal/10 bg-white px-4 py-3 text-left text-xs text-brand-teal transition-colors hover:border-brand-cyan hover:bg-brand-cyan/5">{question}</button>,
              )}</div>
            </div>}
            <div className="space-y-6">{turns.map((turn) => <div key={turn.id} className="space-y-3">
              <div className="ml-8 rounded-2xl rounded-br-md bg-brand-teal px-4 py-3 text-xs leading-6 whitespace-pre-wrap break-words text-white">{turn.question}</div>
              <div className="mr-4">
                <p className="mb-1.5 text-mini font-semibold text-brand-teal">모비</p>
                <div className="rounded-2xl rounded-tl-md border border-brand-teal/10 bg-white px-4 py-3 text-brand-deep">
                  {turn.answer ? (
                    <Streamdown
                      animated
                      caret="circle"
                      isAnimating={turn.status === "pending"}
                      className="min-w-0 break-words text-xs leading-6 text-brand-deep [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_a]:font-semibold [&_a]:text-brand-cyan [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:my-3 [&_blockquote]:border-l-2 [&_blockquote]:border-brand-cyan [&_blockquote]:pl-3 [&_blockquote]:text-brand-teal [&_code]:rounded-md [&_code]:bg-brand-cyan/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-mini [&_code]:text-brand-teal [&_h1]:my-3 [&_h1]:text-base [&_h1]:font-bold [&_h2]:my-3 [&_h2]:text-sm [&_h2]:font-bold [&_h3]:my-2 [&_h3]:text-xs [&_h3]:font-bold [&_li]:pl-1 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_p]:my-2 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-brand-deep [&_pre]:p-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-white [&_strong]:font-bold [&_strong]:text-brand-deep [&_table]:my-3 [&_table]:w-full [&_table]:text-left [&_td]:border-t [&_td]:border-brand-teal/10 [&_td]:p-2 [&_th]:bg-surface-muted [&_th]:p-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
                    >
                      {turn.answer}
                    </Streamdown>
                  ) : (
                    <p className="text-xs leading-6 text-brand-teal/70">
                      {turn.status === "pending" ? "답변을 준비하고 있어요…" : "완료된 답변이 없습니다."}
                    </p>
                  )}
                </div>
                {turn.status === "failed" && <div className="mt-2 flex items-center justify-between gap-2 text-mini text-brand-teal/70"><span>완료되지 않은 대화</span><button type="button" disabled={busy} onClick={() => void send(turn.question)} className="font-semibold text-brand-teal underline underline-offset-4 disabled:opacity-40">다시 시도</button></div>}
              </div>
            </div>)}</div>
            <div ref={bottom} />
          </div>
          <div className="shrink-0 border-t border-brand-teal/10 bg-white p-4">
            {storageError && <p role="status" className="mb-2 text-mini text-brand-teal">{storageError}</p>}
            {error && <p role="alert" className="mb-2 text-mini text-brand-teal">{error}</p>}
            <p role="status" aria-live="polite" className="sr-only">{busy ? "답변 생성 중" : turns.length ? "대화 준비 완료" : "새 대화"}</p>
            <form onSubmit={(event) => { event.preventDefault(); void send(); }} className="flex items-end gap-2 rounded-2xl border border-brand-teal/20 bg-surface-muted/50 p-2 focus-within:border-brand-cyan">
              <textarea ref={input} value={draft} onChange={(event) => setDraft(event.target.value)} rows={2} aria-label="메시지" placeholder="궁금한 내용을 입력하세요"
                onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) { event.preventDefault(); void send(); } }}
                style={{ outline: "none" }}
                className="max-h-32 min-w-0 flex-1 resize-none bg-transparent px-2 py-1 text-xs leading-6 text-brand-deep outline-none placeholder:text-brand-teal/40" />
              {busy ? <button type="button" onClick={() => controller.current?.abort()} aria-label="답변 생성 중지" className="rounded-xl bg-brand-deep p-2.5 text-white"><Square className="size-4" /></button> :
                <button type="submit" disabled={!ready || !draft.trim()} aria-label="메시지 보내기" className="rounded-xl bg-brand-deep p-2.5 text-white transition-colors hover:bg-brand-teal disabled:opacity-30"><Send className="size-4" /></button>}
            </form>
            <p className="mt-2 text-center text-mini text-brand-teal/50">대화는 이 브라우저에 저장됩니다.</p>
          </div>
        </section>
      )}
      <button ref={launcher} type="button" onClick={() => open ? close() : setOpen(true)} aria-label={open ? "AI 챗봇 닫기" : "AI 챗봇 열기"} aria-expanded={open} aria-controls="dashboard-agent-chat"
        className={cn("flex size-14 items-center justify-center rounded-full bg-brand-deep text-white shadow-lg shadow-brand-deep/25 transition-colors hover:bg-brand-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan", busy && "ring-2 ring-brand-cyan ring-offset-2")}>
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>
    </div>
  );
}
