import { validateChatMessages } from "./assistant.validator.js";
import { streamAssistantReply, toUserFacingError } from "./assistant.service.js";

export async function chatWithAssistant(req, res) {
  const { messages, error } = validateChatMessages(req.body?.messages);
  if (error) {
    return res.status(400).json({ error });
  }

  // Respuesta en NDJSON: un evento JSON por línea
  res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  res.flushHeaders();
  const sendEvent = (event) => res.write(`${JSON.stringify(event)}\n`);

  // Si el usuario cierra la pestaña o pulsa "Detener", se corta la llamada a Claude
  const abortController = new AbortController();
  res.on("close", () => abortController.abort());

  try {
    const { stopReason, usage } = await streamAssistantReply(messages, {
      onText: (text) => sendEvent({ type: "text", text }),
      signal: abortController.signal,
    });
    console.log(`[assistant] tokens in=${usage.input_tokens} out=${usage.output_tokens}`);
    sendEvent({ type: "done", stopReason });
  } catch (err) {
    if (!abortController.signal.aborted) {
      console.error("[assistant]", err);
      sendEvent({ type: "error", message: toUserFacingError(err) });
    }
  } finally {
    res.end();
  }
}