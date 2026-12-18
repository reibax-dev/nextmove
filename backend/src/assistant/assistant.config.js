export const ASSISTANT_CONFIG = Object.freeze({
  model: "claude-haiku-5-5",
  // "medium" o "high": se cambia en .env para comparar sin tocar código
  effort: process.env.ASSISTANT_EFFORT ?? "medium",
  // Incluye el razonamiento interno; limita el gasto por respuesta
  maxTokens: 4096,
});

export const CHAT_LIMITS = Object.freeze({
  maxMessages: 30,
  maxCharsPerMessage: 4000,
});