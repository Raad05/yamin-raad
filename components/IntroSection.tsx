"use client";

import { motion } from "motion/react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const IntroSection = () => {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Main background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#ff6b35] via-[#d63447] to-[#0a0e1a]" />

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl">
        {/* Welcome message */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 1 }}
          className="blade-text text-white/80 text-sm md:text-base tracking-[0.3em] mb-8"
        >
          WELCOME TO MY DIGITAL PORTFOLIO
        </motion.div>

        {/* Main Name/Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={
            isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
          }
          transition={{ duration: 1.2, delay: 0.3 }}
          className="blade-title text-6xl md:text-8xl lg:text-9xl text-white mb-4 leading-none"
          style={{
            background: "linear-gradient(45deg, #ffffff, #ff6b35, #d63447)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          ASHABUL YAMIN RAAD
        </motion.h1>

        {/* Professional Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="blade-title text-2xl md:text-4xl text-white/90 mb-8 tracking-wider"
        >
          SOFTWARE ENGINEER I & BLOCKCHAIN DEVELOPER
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="space-y-4"
        >
          <div className="blade-text text-white/70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Building the future of{" "}
            <span className="text-[#ff6b35] font-semibold">
              decentralized systems
            </span>{" "}
            and{" "}
            <span className="text-[#00d4ff] font-semibold">
              Web3 technologies
            </span>
          </div>
        </motion.div>

        {/* Skills highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-wrap justify-center gap-4 mt-12"
        >
          {["Blockchain", "Full Stack", "Smart Contracts", "Web3"].map(
            (skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                className="blade-border bg-black/30 px-6 py-3 backdrop-blur-sm"
              >
                <span className="blade-text text-[#00d4ff] font-medium tracking-wider">
                  {skill}
                </span>
              </motion.div>
            )
          )}
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={
            isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
          }
          transition={{ duration: 1.5, delay: 1.6 }}
          className="absolute top-1/2 left-8 transform -translate-y-1/2"
        >
          <div className="blade-border w-16 h-32 bg-gradient-to-b from-[#00d4ff]/20 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={
            isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
          }
          transition={{ duration: 1.5, delay: 1.8 }}
          className="absolute top-1/2 right-8 transform -translate-y-1/2"
        >
          <div className="blade-border w-16 h-32 bg-gradient-to-b from-[#ff6b35]/20 to-transparent" />
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default IntroSection;
