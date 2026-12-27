import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import {
  loginAdmin,
  logoutAdmin,
  getAdminProfile,
  updateAdminProfile,
  changeAdminPassword,
} from "../controllers/admin.controller.js";

import { requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many login attempts. Please try again later.",
  },
});

// Public route
router.post("/login", loginLimiter, loginAdmin);

// Protected routes
router.post("/logout", requireAdmin, logoutAdmin);
router.get("/me", requireAdmin, getAdminProfile);
router.patch("/profile", requireAdmin, updateAdminProfile);
router.patch("/change-password", requireAdmin, changeAdminPassword);

export default router;