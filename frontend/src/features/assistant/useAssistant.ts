import { useCallback, useEffect, useRef, useState } from "react";
import { streamAssistantReply } from "./assistantApi";
import type { ChatMessage } from "./types";

const STOP_REASON_NOTICES: Record<string, string> = {
  max_tokens: "La respuesta se cortó por ser demasiado larga.",
  refusal: "El asistente no puede ayudar con esta petición.",
};

export function useAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const appendToLastMessage = useCallback((text: string) => {
    setMessages((prev) => {
      const last = prev[prev.length - 1];
      return [...prev.slice(0, -1), { ...last, content: last.content + text }];
    });
  }, []);

  const sendMessage = async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || isStreaming) return;

    // Se descartan respuestas vacías de intentos fallidos
    const history: ChatMessage[] = [
      ...messages.filter((m) => m.content.trim() !== ""),
      { role: "user", content: trimmed },
    ];
    setMessages([...history, { role: "assistant", content: "" }]);
    setError(null);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const stopReason = await streamAssistantReply(history, {
        onText: appendToLastMessage,
        signal: controller.signal,
      });
      const notice = stopReason ? STOP_REASON_NOTICES[stopReason] : undefined;
      if (notice) setError(notice);
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(err instanceof Error ? err.message : "Error inesperado.");
      }
    } finally {
      setIsStreaming(false);
    }
  };

  const stop = () => abortRef.current?.abort();

  const reset = () => {
    stop();
    setMessages([]);
    setError(null);
  };

  return { messages, isStreaming, error, sendMessage, stop, reset };
}
