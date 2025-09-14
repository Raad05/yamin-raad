"use client";

import { motion } from "motion/react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Main background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#ff6b35] via-[#d63447] to-[#0a0e1a]" />

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl">
        {/* Ryan Gosling and Harrison Ford names */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="blade-text text-white/80 text-sm md:text-base tracking-[0.3em] mb-8"
        >
          RYAN GOSLING &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; HARRISON
          FORD
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="blade-title text-6xl md:text-8xl lg:text-9xl text-white mb-4 leading-none"
          style={{
            background: "linear-gradient(45deg, #ffffff, #ff6b35, #d63447)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          BLADE RUNNER
        </motion.h1>

        {/* Year */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="blade-title text-4xl md:text-6xl text-white/90 mb-12 tracking-wider"
        >
          2049
        </motion.div>

        {/* Release Date */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="space-y-4"
        >
          <div className="blade-title text-3xl md:text-5xl text-[#ff6b35] mb-4">
            10.6.17
          </div>
          <div className="blade-text text-white/70 text-lg tracking-wider">
            SEE IT IN <span className="text-white font-bold">REAL D 3D</span>{" "}
            AND <span className="text-white font-bold">IMAX</span>
          </div>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="absolute top-1/2 left-8 transform -translate-y-1/2"
        >
          <div className="blade-border w-16 h-32 bg-gradient-to-b from-[#00d4ff]/20 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 1.4 }}
          className="absolute top-1/2 right-8 transform -translate-y-1/2"
        >
          <div className="blade-border w-16 h-32 bg-gradient-to-b from-[#ff6b35]/20 to-transparent" />
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.6 }}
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

export default HeroSection;
