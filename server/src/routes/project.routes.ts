import { Router } from "express";

import {
  getPublicProjects,
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.js";

import { requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

// Public route: published projects only
router.get("/", getPublicProjects);

// Admin routes: authentication required
router.get("/admin", requireAdmin, getAllProjects);
router.post("/", requireAdmin, createProject);
router.patch("/:id", requireAdmin, updateProject);
router.delete("/:id", requireAdmin, deleteProject);

export default router;