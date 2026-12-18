import Anthropic from "@anthropic-ai/sdk";
import { ASSISTANT_CONFIG } from "./assistant.config.js";
import { SYSTEM_PROMPT } from "./assistant.prompt.js";

// Lee ANTHROPIC_API_KEY del entorno automáticamente
const anthropic = new Anthropic();

export async function streamAssistantReply(messages, { onText, signal }) {
  const stream = anthropic.messages.stream(
    {
      model: ASSISTANT_CONFIG.model,
      max_tokens: ASSISTANT_CONFIG.maxTokens,
      output_config: { effort: ASSISTANT_CONFIG.effort },
      system: SYSTEM_PROMPT,
      messages,
    },
    { signal },
  );

  stream.on("text", onText);

  const finalMessage = await stream.finalMessage();
  return { stopReason: finalMessage.stop_reason, usage: finalMessage.usage };
}

export function toUserFacingError(error) {
  if (error instanceof Anthropic.RateLimitError) {
    return "Demasiadas peticiones. Espera un momento y vuelve a intentarlo.";
  }
  if (error instanceof Anthropic.AuthenticationError) {
    return "El asistente no está configurado correctamente.";
  }
  if (error instanceof Anthropic.APIError) {
    return "El asistente no está disponible ahora mismo.";
  }
  return "Error inesperado del asistente.";
}