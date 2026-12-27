import { cloudinary } from "../config/cloudinary.js";

export function uploadToCloudinary(
  fileBuffer: Buffer,
  folder = "emeka-portfolio/projects"
): Promise<{
  secure_url: string;
  public_id: string;
}> {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Image upload failed."));
          return;
        }

        resolve({
          secure_url: result.secure_url,
          public_id: result.public_id,
        });
      }
    );

    uploadStream.end(fileBuffer);
  });
}

export function deleteFromCloudinary(
  publicId: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.destroy(
      publicId,
      { resource_type: "image" },
      (error, result) => {
        if (error) {
          console.error("Cloudinary API error:", error);
          reject(error);
          return;
        }

        console.log("Cloudinary deletion response:", result);

        if (result?.result === "ok" || result?.result === "not found") {
          resolve();
          return;
        }

        reject(
          new Error(
            `Cloudinary deletion unsuccessful: ${result?.result ?? "Unknown response"}`
          )
        );
      }
    );
  });
}