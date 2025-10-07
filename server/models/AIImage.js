import mongoose from "mongoose";

const aiImageSchema = new mongoose.Schema(
  {
    prompt: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: false, // <-- Make this optional if saving text content
    },
    modelUsed: {
      type: String,
      default: "gemini-pro",
    },
    content: {
      type: String,
      required: false, // <-- Add this if you want to save text content
    },
  },
  { timestamps: true }
);

export default mongoose.model("AIImage", aiImageSchema);