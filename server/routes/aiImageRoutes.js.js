import { Router } from "express";
import { generateAIImage } from "../controllers/AIImageController.js";
import isAuthenticated from "../middlewares/authMiddleware.js";

const router = Router();

// 🔥 Route for generating AI images
router.post("/generate", isAuthenticated, generateAIImage);

export default router;
