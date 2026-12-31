import { Router } from "express";
import projectController from "../controllers/project.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const projectRouter = Router();


projectRouter.get("/",projectController.getAllP);
projectRouter.get("/:id",projectController.getById);
projectRouter.post("/",isAuthenticated, projectController.create);
projectRouter.put("/:id",isAuthenticated, projectController.update);
projectRouter.delete("/:id",isAuthenticated, projectController.remove);

export default projectRouter;