import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      {/* Primary Badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-2 px-4 py-2 bg-purple-300/40 rounded-full text-purple-900 font-medium"
      >
        AI-Powered Image Generation
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-extrabold mb-3"
      >
        Create Stunning{" "}
        <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-yellow-400">
          Images
        </span>{" "}
        with AI
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-lg md:text-xl max-w-2xl mb-8 opacity-90"
      >
        Generate high-quality visuals instantly from simple text prompts — unleash your creativity with next-gen AI models.
      </motion.p>

      {/* Info Box with Typewriter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="bg-[#0D1B2A] text-left font-mono text-sm md:text-base text-green-400 px-6 py-4 mt-6 rounded-lg shadow-md w-full max-w-2xl mx-auto border border-[#1A2B3C]"
      >
        <Typewriter
          words={[
            "// ✨ Try prompts like:",
            "🖼️ A futuristic cyberpunk city at night",
            "🌄 A serene mountain sunrise in watercolor",
            "🐉 A fantasy dragon flying over a castle",
            "🎨 A Van Gogh style starry night beach",
          ]}
          loop={true}
          cursor
          cursorStyle="_"
          typeSpeed={65}
          deleteSpeed={40}
          delaySpeed={2000}
        />
      </motion.div>
    </section>
  );
}
