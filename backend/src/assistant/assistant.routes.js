import { Router } from "express";
import { chatWithAssistant } from "./assistant.controller.js";

const assistantRouter = Router();

assistantRouter.post("/chat", chatWithAssistant);

export default assistantRouter;