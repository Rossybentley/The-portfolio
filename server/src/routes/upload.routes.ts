import { Router } from "express";

import {
  uploadProjectImage,
  deleteProjectImage,
  getProjectImages,
} from "../controllers/upload.controller.js";

import { requireAdmin } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = Router();

router.get("/project-images", requireAdmin, getProjectImages);

router.post(
  "/project-image",
  requireAdmin,
  upload.single("image"),
  uploadProjectImage
);

router.delete(
  "/project-image",
  requireAdmin,
  deleteProjectImage
);

export default router;