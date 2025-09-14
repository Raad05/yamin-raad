"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 500);
          }, 1000);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 bg-[#0a0e1a] flex items-center justify-center"
        >
          <div className="text-center space-y-8">
            {/* Blade Runner 2049 Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              <h1 className="blade-title text-4xl md:text-6xl text-[#ff6b35] mb-4">
                BLADE RUNNER
              </h1>
              <div className="blade-title text-2xl md:text-4xl text-white/80">
                2049
              </div>
            </motion.div>

            {/* Loading Bar */}
            <div className="w-80 max-w-sm mx-auto space-y-4">
              <div className="blade-border bg-black/50 h-2 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#00d4ff] to-[#ff6b35] blade-glow"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>

              <div className="flex justify-between blade-text text-[#00d4ff] text-sm">
                <span>INITIALIZING...</span>
                <span>{progress}%</span>
              </div>
            </div>

            {/* Animated dots */}
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex justify-center space-x-2"
            >
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  className="w-2 h-2 bg-[#00d4ff] rounded-full"
                />
              ))}
            </motion.div>

            {/* System messages */}
            <div className="blade-text text-white/60 text-xs space-y-1">
              {progress > 20 && <div>Loading neural networks...</div>}
              {progress > 40 && <div>Connecting to Wallace Corporation...</div>}
              {progress > 60 && <div>Initializing replicant detection...</div>}
              {progress > 80 && <div>System ready...</div>}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
