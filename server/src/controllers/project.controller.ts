import type { Request, Response } from "express";
import type { Prisma } from "@prisma/client";
import { prisma } from "../config/database.js";
import {
  deleteFromCloudinary,
} from "../services/cloudinary.service.js";
import { z } from "zod";


const projectSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(10),
  content: z.string().optional().nullable(),

  category: z.enum([
    "FULLSTACK",
    "FRONTEND",
    "BACKEND",
    "MOBILE",
    "OTHER",
  ]),

  technologies: z.array(z.string()).min(1),

  // Project media
  imageUrl: z.string().url().optional().nullable(),
  imagePublicId: z.string().optional().nullable(),
  liveUrl: z.string().url().optional().nullable(),
  githubUrl: z.string().url().optional().nullable(),

  // Case study information
  role: z.string().optional().nullable(),
  year: z.number().int().min(1900).max(2100).optional().nullable(),
  overview: z.string().optional().nullable(),
  challenge: z.string().optional().nullable(),
  solution: z.string().optional().nullable(),

  // Structured case study content
  features: z.array(z.unknown()).optional().nullable(),
  process: z.array(z.unknown()).optional().nullable(),
  gallery: z.array(z.unknown()).optional().nullable(),

  // Development showcase
  developmentTitle: z.string().optional().nullable(),
  developmentDescription: z.string().optional().nullable(),
  developmentImageUrl: z.string().url().optional().nullable(),
  developmentImagePublicId: z.string().optional().nullable(),

  // Publishing and organization
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

function removeUndefined<T extends Record<string, unknown>>(data: T) {
  return Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined)
  );
}

// PUBLIC: Get published projects
export async function getPublicProjects(
  _req: Request,
  res: Response
) {
  try {
    const projects = await prisma.project.findMany({
      where: { published: true },
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });

    return res.json({ projects });
  } catch (error) {
    console.error("Get public projects error:", error);

    return res.status(500).json({
      message: "Unable to retrieve projects.",
    });
  }
}

// ADMIN: Get all projects
export async function getAllProjects(
  _req: Request,
  res: Response
) {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });

    return res.json({ projects });
  } catch (error) {
    console.error("Get all projects error:", error);

    return res.status(500).json({
      message: "Unable to retrieve projects.",
    });
  }
}

// ADMIN: Create project
export async function createProject(
  req: Request,
  res: Response
) {
  try {
    const validation = projectSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: "Invalid project data.",
        errors: validation.error.flatten(),
      });
    }

    const projectData = removeUndefined(validation.data);

    const project = await prisma.project.create({
      data: projectData as Prisma.ProjectCreateInput,
    });

    return res.status(201).json({
      message: "Project created successfully.",
      project,
    });
  } catch (error) {
    console.error("Create project error:", error);

    return res.status(500).json({
      message: "Unable to create project.",
    });
  }
}

// ADMIN: Update project and clean up replaced image
export async function updateProject(
  req: Request,
  res: Response
) {
  try {
    const projectId = req.params.id;

    if (typeof projectId !== "string") {
      return res.status(400).json({
        message: "Invalid project ID.",
      });
    }

    const validation = projectSchema.partial().safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: "Invalid project data.",
        errors: validation.error.flatten(),
      });
    }

    const existingProject = await prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!existingProject) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    const projectData = removeUndefined(validation.data);

    const updatedProject = await prisma.project.update({
      where: { id: projectId },
      data: projectData as Prisma.ProjectUpdateInput,
    });

    const oldImagePublicId = existingProject.imagePublicId;
    const newImagePublicId = updatedProject.imagePublicId;

    if (
      oldImagePublicId &&
      oldImagePublicId !== newImagePublicId &&
      oldImagePublicId.startsWith("emeka-portfolio/projects/")
    ) {
      try {
        await deleteFromCloudinary(oldImagePublicId);
        console.log("Old Cloudinary image deletion completed:", oldImagePublicId);
      } catch (imageError) {
        console.error("Old image cleanup error:", imageError);

        return res.status(200).json({
          message: "Project updated, but the old image could not be removed from Cloudinary.",
          project: updatedProject,
          imageCleanup: "failed",
        });
      }
    }

    return res.json({
      message: "Project updated successfully.",
      project: updatedProject,
    });
  } catch (error) {
    console.error("Update project error:", error);

    return res.status(500).json({
      message: "Unable to update project.",
    });
  }
}

// ADMIN: Delete project and its Cloudinary image
export async function deleteProject(
  req: Request,
  res: Response
) {
  try {
    const projectId = req.params.id;

    if (typeof projectId !== "string") {
      return res.status(400).json({
        message: "Invalid project ID.",
      });
    }

    const existingProject = await prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!existingProject) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    await prisma.project.delete({
      where: { id: projectId },
    });

    console.log("Project deleted from database:", existingProject.title);
    console.log("Cloudinary image public ID:", existingProject.imagePublicId);

    if (existingProject.imagePublicId) {
      const publicId = existingProject.imagePublicId;

      if (publicId.startsWith("emeka-portfolio/projects/")) {
        try {
          await deleteFromCloudinary(publicId);
        } catch (imageError) {
          console.error("Cloudinary cleanup error:", imageError);

          return res.status(200).json({
            message: "Project deleted, but its image could not be removed from Cloudinary.",
            imageCleanup: "failed",
          });
        }
      }
    }

    return res.json({
      message: "Project and associated image deleted successfully.",
    });
  } catch (error) {
    console.error("Delete project error:", error);

    return res.status(500).json({
      message: "Unable to delete project.",
    });
  }
}