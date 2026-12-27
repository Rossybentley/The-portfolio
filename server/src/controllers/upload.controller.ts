import type { Request, Response } from "express";
import { cloudinary } from "../config/cloudinary.js";
import { prisma } from "../config/database.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../services/cloudinary.service.js";

const PROJECT_FOLDER = "emeka-portfolio/projects";

// Upload project image
export async function uploadProjectImage(
  req: Request,
  res: Response
) {
  try {
    if (!req.file) {
      res.status(400).json({
        message: "Please select an image to upload.",
      });
      return;
    }

    const result = await uploadToCloudinary(req.file.buffer);

    res.status(201).json({
      message: "Image uploaded successfully.",
      imageUrl: result.secure_url,
      imagePublicId: result.public_id,
    });
  } catch (error) {
    console.error("Image upload error:", error);

    res.status(500).json({
      message: "Failed to upload image.",
    });
  }
}

// Delete project image
export async function deleteProjectImage(
  req: Request,
  res: Response
) {
  try {
    const { publicId } = req.body;

    if (
      !publicId ||
      typeof publicId !== "string" ||
      !publicId.startsWith(`${PROJECT_FOLDER}/`)
    ) {
      res.status(400).json({
        message: "A valid project image public ID is required.",
      });
      return;
    }

    const existingProject = await prisma.project.findFirst({
      where: {
        imagePublicId: publicId,
      },
      select: {
        id: true,
        title: true,
      },
    });

    if (existingProject) {
      res.status(409).json({
        message: "This image is currently being used by a project.",
        project: existingProject,
      });
      return;
    }

    await deleteFromCloudinary(publicId);

    res.json({
      message: "Image deleted successfully.",
    });
  } catch (error) {
    console.error("Image deletion error:", error);

    res.status(500).json({
      message: "Failed to delete image.",
    });
  }
}

// Retrieve project images
export async function getProjectImages(
  _req: Request,
  res: Response
) {
  try {
    const result = await cloudinary.api.resources({
      type: "upload",
      resource_type: "image",
      prefix: `${PROJECT_FOLDER}/`,
      max_results: 100,
      direction: "desc",
    });

    const publicIds = result.resources.map(
      (image: { public_id: string }) => image.public_id
    );

    const projects = await prisma.project.findMany({
      where: {
        imagePublicId: {
          in: publicIds,
        },
      },
      select: {
        imagePublicId: true,
        title: true,
      },
    });

    const projectMap = new Map(
      projects.map((project) => [
        project.imagePublicId,
        project.title,
      ])
    );

    const images = result.resources.map(
      (image: {
        public_id: string;
        secure_url: string;
        format: string;
        width: number;
        height: number;
        bytes: number;
        created_at: string;
      }) => ({
        publicId: image.public_id,
        imageUrl: image.secure_url,
        format: image.format,
        width: image.width,
        height: image.height,
        bytes: image.bytes,
        createdAt: image.created_at,
        inUse: projectMap.has(image.public_id),
        usedBy: projectMap.get(image.public_id) ?? null,
      })
    );

    res.json({
      images,
      total: images.length,
    });
  } catch (error) {
    console.error("Cloudinary image retrieval error:", error);

    res.status(500).json({
      message: "Failed to retrieve project images.",
    });
  }
}