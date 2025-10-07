import { GoogleGenerativeAI } from "@google/generative-ai";
import AIImage from "../models/AIImage.js";

const apiKey = process.env.GOOGLE_API_KEY;
if (!apiKey) throw new Error("❌ GOOGLE_API_KEY missing in .env");

// Initialize the client
const genAI = new GoogleGenerativeAI({ apiKey });

export const generateAIImage = async (req, res) => {
  try {
    const { prompt, model = "gemini-2.5-pro" } = req.body;
    if (!prompt) return res.status(400).json({ success: false, message: "Prompt is required" });

    // Use the generateImage method directly on the client
    const response = await genAI.generateImage({
      model,
      prompt,
      size: "1024x1024",
    });

    // The image is returned as base64
    const base64Image = response?.artifacts?.[0]?.image;
    if (!base64Image) return res.status(500).json({ success: false, message: "No image returned" });

    const imageUrl = `data:image/png;base64,${base64Image}`;

    const aiImage = new AIImage({ prompt, imageUrl, modelUsed: model });
    await aiImage.save();

    res.status(200).json({ success: true, data: aiImage });
  } catch (err) {
    console.error("❌ AI Image Generation Error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getAllAIImages = async (req, res) => {
  try {
    const images = await AIImage.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: images });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
