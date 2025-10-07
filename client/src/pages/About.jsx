import React from "react";
import { motion } from "framer-motion";
import aboutImage from "../assets/AI.jpg"; // Ensure path is correct
import { Link } from "react-router-dom";

export default function AboutSection() {
  return (
    <section className="text-white px-6 py-16">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12">

        {/* Text Content */}
        <div className="md:w-1/2 text-left space-y-6">
          <h2 className="text-4xl font-bold leading-tight">
            <span className="text-yellow-400">AI Image Generator</span>{" "}
            
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <p className="text-lg opacity-90">
              Our AI-powered Image Generation platform transforms your ideas into
              stunning visuals — instantly from text prompts.
            </p>
            <p className="text-base opacity-80">
              Whether you're a designer, developer, or just exploring creativity,
              our system generates high-quality images tailored to your imagination.
            </p>
            <p className="text-base opacity-80">
              From futuristic cityscapes to hand-drawn styles, you can explore endless
              possibilities with a few simple words.
            </p>
            <p className="text-base opacity-80">
              Think of it as your creative assistant — available 24/7 to bring your
              vision to life with AI.
            </p>
          </motion.div>

          {/* Button */}
          <Link to="/generate">
            <motion.button
              className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium rounded-lg shadow-md"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Start Generating
            </motion.button>
          </Link>
        </div>

        {/* Image Content with Animation */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.img
            src={aboutImage}
            alt="AI generating creative artwork"
            className="rounded-xl w-full shadow-lg"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
