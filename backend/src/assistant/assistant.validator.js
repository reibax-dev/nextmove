import { CHAT_LIMITS } from "./assistant.config.js";

const VALID_ROLES = new Set(["user", "assistant"]);

export function validateChatMessages(input) {
  if (!Array.isArray(input) || input.length === 0) {
    return { error: "Se requiere al menos un mensaje." };
  }
  if (input.length > CHAT_LIMITS.maxMessages) {
    return { error: "La conversación es demasiado larga. Empieza una nueva." };
  }

  for (const message of input) {
    if (!VALID_ROLES.has(message?.role)) {
      return { error: "Rol de mensaje no válido." };
    }
    if (typeof message.content !== "string" || message.content.trim() === "") {
      return { error: "Los mensajes no pueden estar vacíos." };
    }
    if (message.content.length > CHAT_LIMITS.maxCharsPerMessage) {
      return { error: `Máximo ${CHAT_LIMITS.maxCharsPerMessage} caracteres por mensaje.` };
    }
  }

  if (input[0].role !== "user" || input.at(-1).role !== "user") {
    return { error: "La conversación debe empezar y terminar con un mensaje del usuario." };
  }

  // Solo se reenvían los campos esperados, nunca el body tal cual
  return { messages: input.map(({ role, content }) => ({ role, content })) };
}