import type { AssistantStreamEvent, ChatMessage } from "./types";

const CHAT_ENDPOINT = "/api/assistant/chat";

interface StreamOptions {
  onText: (text: string) => void;
  signal: AbortSignal;
}

export async function streamAssistantReply(
  messages: ChatMessage[],
  { onText, signal }: StreamOptions,
): Promise<string | null> {
  const response = await fetch(CHAT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  });

  if (!response.ok || !response.body) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error ?? "No se pudo contactar con el asistente.");
  }

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  let stopReason: string | null = null;

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += value;
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? ""; // la última línea puede estar incompleta

    for (const line of lines) {
      if (!line.trim()) continue;
      const event = JSON.parse(line) as AssistantStreamEvent;

      if (event.type === "text") onText(event.text);
      else if (event.type === "done") stopReason = event.stopReason;
      else throw new Error(event.message);
    }
  }

  return stopReason;
}
