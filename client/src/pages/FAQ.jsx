import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What is AI Image Generator?",
    answer:
      "AI Image Generator is a platform that creates high-quality images from simple text prompts using advanced AI models. You can generate visuals in multiple styles instantly.",
  },
  {
    question: "How do I create images?",
    answer:
      "Simply enter a descriptive text prompt, choose your preferred style or filters, and the AI will generate a stunning image based on your input.",
  },
  {
    question: "Can I customize the images?",
    answer:
      "Yes! You can control colors, themes, styles, and details to make the image match your creative vision.",
  },
  {
    question: "Can I download the images?",
    answer:
      "Absolutely. You can download your AI-generated images in high-resolution formats for personal or professional use.",
  },
  {
    question: "Is it free to use?",
    answer:
      "Yes, the platform offers free access to generate AI images with optional premium features for advanced usage.",
  },
  {
    question: "Can I share my creations?",
    answer:
      "Yes, you can share your images directly with friends, communities, or on social media seamlessly.",
  },
];

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="text-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-red-700 to-orange-500">
          Frequently Asked Questions
        </h2>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border border-gray-700 rounded-xl p-5 transition-all duration-200"
            >
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleAnswer(index)}
              >
                <h3 className="text-lg md:text-xl font-semibold">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-yellow-400" />
                </motion.div>
              </div>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden mt-3"
                  >
                    <p className="text-base text-gray-300">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQs;
