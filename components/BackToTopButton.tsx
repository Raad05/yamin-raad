"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 blade-border bg-gradient-to-r from-[#ff6b35] to-[#d63447] p-4 backdrop-blur-sm hover:from-[#d63447] hover:to-[#ff6b35] transition-all duration-300"
          aria-label="Back to top"
        >
          <motion.div
            animate={{ y: [-2, 2, -2] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-6 flex items-center justify-center"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white"
            >
              <path
                d="M12 19V5M5 12L12 5L19 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* Decorative blade runner elements */}
          <div className="absolute top-1 right-1 w-2 h-2 bg-[#00d4ff] rounded-full blade-pulse" />
          <div className="absolute bottom-1 left-1 w-1 h-4 bg-[#00d4ff]/30" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTopButton;
