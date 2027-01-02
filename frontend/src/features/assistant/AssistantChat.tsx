import { useState, type FormEvent } from "react";
import { useAssistant } from "./useAssistant";
import "./AssistantChat.css";

export function AssistantChat() {
  const { messages, isStreaming, error, sendMessage, stop, reset } =
    useAssistant();
  const [draft, setDraft] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(draft);
    setDraft("");
  };

  return (
    <section className="assistant">
      <header className="assistant__header">
        <h2>Asistente IA</h2>
        <button type="button" onClick={reset} disabled={messages.length === 0}>
          Nueva conversación
        </button>
      </header>

      <ol className="assistant__messages" aria-live="polite">
        {messages.map((message, index) => (
          <li
            key={index}
            className={`assistant__message assistant__message--${message.role}`}
          >
            {message.content || "…"}
          </li>
        ))}
      </ol>

      {error && (
        <p className="assistant__error" role="alert">
          {error}
        </p>
      )}

      <form className="assistant__form" onSubmit={handleSubmit}>
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Pregúntale algo al asistente…"
          rows={2}
          maxLength={4000}
        />
        {isStreaming ? (
          <button type="button" onClick={stop}>
            Detener
          </button>
        ) : (
          <button type="submit" disabled={!draft.trim()}>
            Enviar
          </button>
        )}
      </form>
    </section>
  );
}
