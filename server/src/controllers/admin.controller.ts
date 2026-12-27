import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../config/database.js";

export async function loginAdmin(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const admin = await prisma.admin.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!admin) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      admin.passwordHash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = jwt.sign(
      { adminId: admin.id },
      secret,
      { expiresIn: "1d" }
    );

    res.cookie("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

    return res.json({
      message: "Login successful.",
      admin: {
        id: admin.id,
        email: admin.email,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);

    return res.status(500).json({
      message: "Something went wrong during login.",
    });
  }
}

export async function logoutAdmin(_req: Request, res: Response) {
  res.clearCookie("admin_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  return res.json({
    message: "Logged out successfully.",
  });
}

export async function getAdminProfile(req: Request, res: Response) {
  try {
    const adminId = req.adminId;

    if (!adminId) {
      return res.status(401).json({
        message: "Unauthorized.",
      });
    }

    const admin = await prisma.admin.findUnique({
      where: { id: adminId },
      select: {
        id: true,
        email: true,
        createdAt: true,
      },
    });

    if (!admin) {
      return res.status(404).json({
        message: "Admin account not found.",
      });
    }

    return res.json({ admin });
  } catch (error) {
    console.error("Admin profile error:", error);

    return res.status(500).json({
      message: "Unable to retrieve admin profile.",
    });
  }
}

// Update admin email
export async function updateAdminProfile(req: Request, res: Response) {
  try {
    const adminId = req.adminId;
    const { email } = req.body;

    if (!adminId) {
      return res.status(401).json({
        message: "Unauthorized.",
      });
    }

    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        message: "A valid email address is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Please provide a valid email address.",
      });
    }

    const existingAdmin = await prisma.admin.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingAdmin && existingAdmin.id !== adminId) {
      return res.status(409).json({
        message: "This email address is already in use.",
      });
    }

    const admin = await prisma.admin.update({
      where: { id: adminId },
      data: { email: normalizedEmail },
      select: {
        id: true,
        email: true,
        createdAt: true,
      },
    });

    return res.json({
      message: "Email updated successfully.",
      admin,
    });
  } catch (error) {
    console.error("Admin profile update error:", error);

    return res.status(500).json({
      message: "Unable to update admin profile.",
    });
  }
}

// Change admin password
export async function changeAdminPassword(req: Request, res: Response) {
  try {
    const adminId = req.adminId;
    const { currentPassword, newPassword } = req.body;

    if (!adminId) {
      return res.status(401).json({
        message: "Unauthorized.",
      });
    }

    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string"
    ) {
      return res.status(400).json({
        message: "Current and new passwords are required.",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: "New password must contain at least 8 characters.",
      });
    }

    if (newPassword.length > 128) {
      return res.status(400).json({
        message: "New password is too long.",
      });
    }

    const admin = await prisma.admin.findUnique({
      where: { id: adminId },
    });

    if (!admin) {
      return res.status(404).json({
        message: "Admin account not found.",
      });
    }

    const passwordMatches = await bcrypt.compare(
      currentPassword,
      admin.passwordHash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Current password is incorrect.",
      });
    }

    const samePassword = await bcrypt.compare(
      newPassword,
      admin.passwordHash
    );

    if (samePassword) {
      return res.status(400).json({
        message: "Choose a password different from your current password.",
      });
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);

    await prisma.admin.update({
      where: { id: adminId },
      data: { passwordHash },
    });

    res.clearCookie("admin_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return res.json({
      message: "Password changed successfully. Please log in again.",
    });
  } catch (error) {
    console.error("Password change error:", error);

    return res.status(500).json({
      message: "Unable to change password.",
    });
  }
}