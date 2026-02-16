import { Request, Response } from "express";
import { sendSuccess, sendError } from "../common/utils/responseHandler";
import { createFood as createFoodService } from "../services/foodService";
import { storage } from "../config/appwrite";
import { ID } from "node-appwrite";
import fs from "fs";
import os from "os";
import path from "path";
import { Readable } from "stream";

export const createFood = async (req: Request, res: Response) => {
  try {
    const {
      name,
      price,
      category,
      description,
      pickUp = false,
      delivery = false,
      selectedIngredients = [],
      image = null,
    } = req.body as any;

    // Basic validation
    if (!name || name === "")
      return sendError(res, "Missing field: name", 400, "Validation Error");

    const parsedPrice = typeof price === "number" ? price : parseFloat(price);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0)
      return sendError(res, "Invalid price", 400, "Validation Error");

    if (!category || category === "")
      return sendError(res, "Missing field: category", 400, "Validation Error");

    // handle image upload: prefer multer `req.file` (memoryStorage), else accept base64
    let imagePayload: any = null;
    const uploadedFile = (req as any).file;

    if (uploadedFile && uploadedFile.buffer) {
      try {
        const buffer: Buffer = uploadedFile.buffer;
        const mime: string = uploadedFile.mimetype || "image/jpeg";
        const ext = (mime.split("/")[1] || "jpg").split("+")[0];
        const bucketId =
          process.env.APPWRITE_STORAGE_BUCKET || "698f05500027e2245595";

        const stream = Readable.from(buffer);
        const file = await storage.createFile(
          bucketId,
          ID.unique(),
          stream as any,
        );
        imagePayload = file;
      } catch (err) {
        return sendError(
          res,
          "Failed to upload image file",
          500,
          "Image Error",
        );
      }
    } else if (typeof image === "string" && image.length > 0) {
      if (image.startsWith("data:")) {
        try {
          const matches = image.match(/^data:(.+);base64,(.+)$/);
          if (!matches) throw new Error("Invalid data URL");
          const mime = matches[1];
          const b64 = matches[2];
          const ext = mime.split("/")[1] || "jpg";
          const tmpDir = os.tmpdir();
          const tmpName = `food-image-${Date.now()}.${ext}`;
          const tmpPath = path.join(tmpDir, tmpName);
          fs.writeFileSync(tmpPath, Buffer.from(b64, "base64"));

          const bucketId =
            process.env.APPWRITE_STORAGE_BUCKET || "698f05500027e2245595";
          const file = await storage.createFile(
            bucketId,
            ID.unique(),
            fs.createReadStream(tmpPath) as any,
          );
          imagePayload = file;

          // cleanup
          try {
            fs.unlinkSync(tmpPath);
          } catch (_) {}
        } catch (err) {
          return sendError(
            res,
            "Failed to process image data",
            400,
            "Image Error",
          );
        }
      } else if (!image.startsWith("file://")) {
        // assume image is a remote URL or already an uploaded file id
        imagePayload = image;
      }
      // silently skip file:// URLs (from form fields); actual files come via req.file
    }

    const payload = {
      name: String(name),
      price: parsedPrice,
      category: String(category).toUpperCase(),
      description: description ? String(description) : "",
      pickup: Boolean(pickUp),
      delivery: Boolean(delivery),
      ingredients: Array.isArray(selectedIngredients)
        ? selectedIngredients.map(String)
        : [],
      image: imagePayload || null,
      // isAvailable: true,
      // createdAt: new Date().toISOString(),
      // updatedAt: new Date().toISOString(),
    } as any;

    const created = await createFoodService(payload);
    return sendSuccess(res, created, "Food item created", 201);
  } catch (err) {
    return sendError(res, err as Error);
  }
};

export default { createFood };
