import { Router } from "express";

import {
  uploadProjectImage,
  deleteProjectImage,
} from "../controllers/upload.controller.js";

import { requireAdmin } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = Router();

// Upload project image
router.post(
  "/project-image",
  requireAdmin,
  upload.single("image"),
  uploadProjectImage
);

// Delete project image
router.delete(
  "/project-image",
  requireAdmin,
  deleteProjectImage
);

export default router;