import { apiInstance } from "./apiProvider";

export type AgentMessage = { role: "user" | "assistant"; content: string };

export async function streamAgentChat(
  message: string,
  previousMessages: AgentMessage[],
  signal: AbortSignal,
  onDelta: (delta: string) => void,
): Promise<void> {
  const response = await apiInstance.post<ReadableStream<Uint8Array>>(
    "/api/agent/chat",
    { message, previousMessages },
    {
      adapter: "fetch",
      responseType: "stream",
      timeout: 0,
      signal,
      headers: { Accept: "text/event-stream" },
    },
  );
  if (!String(response.headers["content-type"]).includes("text/event-stream")) {
    throw new Error("채팅 응답 형식이 올바르지 않습니다.");
  }

  const reader = response.data.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let event = "";
  let data: string[] = [];
  let completed = false;

  function dispatch() {
    if (data.length) {
      const payload = JSON.parse(data.join("\n"));
      if (event === "error") {
        throw new Error(typeof payload.message === "string" ? payload.message : "답변을 생성하지 못했습니다.");
      }
      if (event === "delta" && typeof payload.delta === "string") onDelta(payload.delta);
      if (event === "done") completed = true;
    }
    event = "";
    data = [];
  }

  try {
    while (!completed) {
      const chunk = await reader.read();
      buffer += decoder.decode(chunk.value, { stream: !chunk.done });
      let end: number;
      while ((end = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, end).replace(/\r$/, "");
        buffer = buffer.slice(end + 1);
        if (!line) dispatch();
        else if (line.startsWith("event:")) event = line.slice(6).trim();
        else if (line.startsWith("data:")) data.push(line.slice(5).replace(/^ /, ""));
        if (completed) break;
      }
      if (chunk.done) break;
    }
    if (!completed) throw new Error("응답 연결이 끊겼습니다. 다시 시도해 주세요.");
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
