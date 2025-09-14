"use client";

import { motion } from "motion/react";

const HistorySection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-4">
      {/* Background with character silhouette */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a] via-[#1a2332] to-[#0a0e1a]" />

      {/* Character silhouette overlay */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-black/60 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <div className="flex items-center space-x-4 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-2 border-[#00d4ff] rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-[#00d4ff] rounded-full blade-pulse" />
            </motion.div>
            <div className="blade-text text-[#00d4ff] text-sm tracking-wider">
              HISTORIA
            </div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="blade-title text-4xl md:text-6xl text-white mb-6"
          >
            HISTORIA
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="space-y-6 blade-text text-white/80 text-lg leading-relaxed"
          >
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam,{" "}
              <span className="text-[#ff6b35] font-semibold">quis</span> nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat.
            </p>

            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="h-0.5 bg-gradient-to-r from-[#00d4ff] to-transparent"
          />
        </motion.div>

        {/* Right side - Character portrait */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          <div className="relative blade-border p-6 bg-gradient-to-br from-[#1a2332] to-[#0a0e1a]">
            {/* Character name */}
            <div className="absolute top-4 right-4 text-right">
              <div className="blade-text text-white text-2xl font-bold tracking-wider mb-1">
                RYAN
              </div>
              <div className="blade-text text-white text-2xl font-bold tracking-wider">
                GOSLING
              </div>
            </div>

            {/* Placeholder for character image */}
            <div className="w-full h-80 bg-gradient-to-br from-[#ff6b35]/20 to-[#d63447]/20 rounded-lg flex items-center justify-center">
              <div className="text-white/50 blade-text text-lg">
                CHARACTER PORTRAIT
              </div>
            </div>

            {/* Tech interface elements */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="space-y-1">
                <div className="w-16 h-1 bg-[#00d4ff] blade-pulse" />
                <div className="w-12 h-1 bg-[#ff6b35]/50" />
                <div className="w-20 h-1 bg-[#00d4ff]/30" />
              </div>
              <div className="blade-text text-[#00d4ff] text-xs">
                ID: K-2049
              </div>
            </div>
          </div>

          {/* Floating UI elements */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-4 -right-4 w-8 h-8 border border-[#00d4ff] bg-[#0a0e1a] flex items-center justify-center"
          >
            <div className="w-3 h-3 bg-[#00d4ff] blade-pulse" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-4 -left-4 w-6 h-6 border border-[#ff6b35] bg-[#0a0e1a] rotate-45"
          />
        </motion.div>
      </div>

      {/* Vertical text on the right */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute right-8 top-1/2 transform -translate-y-1/2"
      >
        <div
          className="blade-text text-[#00d4ff]/50 text-sm tracking-widest"
          style={{ writingMode: "vertical-rl" }}
        >
          BLADE RUNNER 2049
        </div>
      </motion.div>
    </section>
  );
};

export default HistorySection;
