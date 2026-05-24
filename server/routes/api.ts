import { Router } from "express";
import { login, getProfile } from "../controllers/authController";
import { getAllProjects, getProjectById, createProject, updateProject, deleteProject } from "../controllers/projectController";
import { sendMessage, getAllMessages, deleteMessage } from "../controllers/messageController";
import { authMiddleware } from "../middleware/auth";

const router = Router();

// Authentication Routes
router.post("/auth/login", login);
router.get("/auth/me", authMiddleware as any, getProfile);

// Project Routes
router.get("/projects", getAllProjects);
router.get("/projects/:id", getProjectById);
router.post("/projects", authMiddleware as any, createProject);
router.put("/projects/:id", authMiddleware as any, updateProject);
router.delete("/projects/:id", authMiddleware as any, deleteProject);

// Message Routes
router.post("/messages", sendMessage);
router.get("/messages", authMiddleware as any, getAllMessages);
router.delete("/messages/:id", authMiddleware as any, deleteMessage);

export default router;
