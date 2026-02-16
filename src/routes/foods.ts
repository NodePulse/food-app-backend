import express from "express";
import multer from "multer";
import { createFood } from "../controllers/foodController";

const router = express.Router();

// Use memory storage so we can upload buffer directly to Appwrite
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("image"), createFood);

export default router;
