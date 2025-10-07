import { useState, useEffect } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function FeaturesSection() {
  const features = [
    {
      title: "AI-Powered Image Creation",
      description:
        "Transform simple text prompts into stunning, high-quality images instantly.",
      icon: "🤖",
    },
    {
      title: "Multiple Styles & Filters",
      description:
        "Generate images in various artistic styles, from realistic to abstract.",
      icon: "📝",
    },
    {
      title: "Customizable Prompts",
      description:
        "Control colors, themes, and details to match your creative vision.",
      icon: "⚙️",
    },
    {
      title: "High-Resolution Downloads",
      description:
        "Save your AI-generated images in high-quality formats for digital or print use.",
      icon: "💸",
    },
    {
      title: "Instant Sharing",
      description:
        "Share your creations with friends and communities effortlessly.",
      icon: "🐞",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % features.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-yellow-400">Key Features</h2>
        <p className="text-gray-300 mt-3 text-base sm:text-lg">
          Explore the powerful features of our AI Image Generation platform. Create, customize, and share stunning visuals with ease.
        </p>

        <div className="relative mt-12 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="p-8 w-full sm:w-3/4 lg:w-2/3 rounded-lg border shadow-lg"
            >
              <div className="text-5xl">{features[currentIndex].icon}</div>
              <h3 className="text-2xl font-semibold mt-4">
                {features[currentIndex].title}
              </h3>
              <p className="text-white mt-2 text-sm sm:text-base">
                {features[currentIndex].description}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.2, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            className="absolute left-2 sm:left-[-3rem] border rounded-full p-4 shadow-md transition"
          >
            <FiArrowLeft size={24} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.2, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            className="absolute right-2 sm:right-[-3rem] border rounded-full p-4 shadow-md transition"
          >
            <FiArrowRight size={24} />
          </motion.button>
        </div>

        <div className="flex justify-center mt-6 space-x-2">
          {features.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === currentIndex ? "bg-yellow-400" : "bg-gray-500"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
