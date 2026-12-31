import "dotenv/config"; // carga el .env en process.env (no pisa las variables que ya existan)

const REQUIRED = [PORT, MONGO_URI, ANTHROPIC_API_KEY,ASSISTANT_EFFORT];

const getEnv = () => {
  const missing = REQUIRED.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Faltan variables de entorno: ${missing.join(", ")}. Revisa tu .env (mira .env.example)`);
  }

  return {
    PORT: Number(process.env.PORT) || 3000,
    MONGO_URI:process.env.MONGO_URI,
    ANTHROPIC_API_KEY:process.env.ANTHROPIC_API_KEY,
    ASSISTANT_EFFORT:process.env.ASSISTANT_EFFORT || "medium"
  };
};

/** @type {Env} */
export const env = getEnv();