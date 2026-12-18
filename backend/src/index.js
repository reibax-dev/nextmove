import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import assistantRouter from "./assistant/assistant.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 });
});
app.use("/api/assistant", assistantRouter);

await mongoose.connect(process.env.MONGO_URI);
console.log("MongoDB conectado");

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API en http://localhost:${PORT}`));
