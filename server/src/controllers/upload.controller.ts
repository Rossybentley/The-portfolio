import type { Request, Response } from "express";
import { uploadToCloudinary } from "../services/cloudinary.service.js";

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
export async function deleteProjectImage(
  req: Request,
  res: Response
) {
  try {
    const { publicId } = req.body;

    if (!publicId || typeof publicId !== "string") {
      res.status(400).json({
        message: "A valid image public ID is required.",
      });
      return;
    }
    if (!publicId.startsWith("emeka-portfolio/projects/")) {
  res.status(403).json({
    message: "You cannot delete images outside the projects folder.",
  });
  return;
}

    const { deleteFromCloudinary } = await import(
      "../services/cloudinary.service.js"
    );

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