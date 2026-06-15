import { v2 as cloudinary } from "cloudinary";
import { serverConfig } from "@/lib/config";

cloudinary.config({
  cloud_name: serverConfig.cloudinary.cloudName,
  api_key: serverConfig.cloudinary.apiKey,
  api_secret: serverConfig.cloudinary.apiSecret,
  secure: true
});

export interface UploadedImage {
  publicId: string;
  url: string;
  width: number;
  height: number;
}

export async function uploadImage(fileBuffer: Buffer, folder: string): Promise<UploadedImage> {
  return new Promise<UploadedImage>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Upload failed"));
          return;
        }
        resolve({
          publicId: result.public_id,
          url: result.secure_url,
          width: result.width,
          height: result.height
        });
      }
    );
    stream.end(fileBuffer);
  });
}

export async function deleteImage(publicId: string): Promise<void> {
  await cloudinary.uploader.destroy(publicId);
}
