import { Router } from "express";
import authRouter from "./auth.routes.js";
import projectRouter from "./project.routes.js";

// El índice de la API: cada grupo de rutas vive en su propio archivo
const router = Router();

router.get("/api/health", (req, res) => {
  res.json({ message: "OK" });
});

router.use("/api/auth", authRouter);
router.use("/api/projects", projectRouter);

export default router;