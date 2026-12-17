import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

declare module "express-serve-static-core" {
  interface Request {
    adminId?: string;
  }
}

interface AdminTokenPayload {
  adminId: string;
}

export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const token = req.cookies?.admin_token;

    if (!token) {
      return res.status(401).json({
        message: "Authentication required.",
      });
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const decoded = jwt.verify(token, secret) as AdminTokenPayload;

    req.adminId = decoded.adminId;

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired session.",
    });
  }
}