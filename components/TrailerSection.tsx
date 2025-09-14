"use client";

import { motion } from "motion/react";

const TrailerSection = () => {
  const trailerData = {
    actors: ["RYAN GOSLING", "HARRISON FORD"],
    releaseDate: "10.06.17",
    number: "01",
  };

  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Main orange gradient background */}
      <div className="absolute inset-0 blade-orange-gradient" />

      {/* Atmospheric overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30" />

      {/* Content Container */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl w-full">
          {/* Navigation arrows */}
          <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 border-2 border-white/50 bg-black/20 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              ←
            </motion.button>
          </div>

          <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 border-2 border-white/50 bg-black/20 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              →
            </motion.button>
          </div>

          {/* Top section - Anterior button */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="absolute top-8 left-8"
          >
            <div className="blade-border bg-black/50 px-6 py-3 skew-x-[-15deg]">
              <span className="blade-text text-white tracking-wider inline-block skew-x-[15deg]">
                ANTERIOR
              </span>
            </div>
          </motion.div>

          {/* Main content area */}
          <div className="text-center space-y-8">
            {/* Actors names */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="blade-text text-white text-lg md:text-xl tracking-[0.3em] opacity-90"
            >
              {trailerData.actors.join(" ")}
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="ml-8 text-3xl"
              >
                ▶
              </motion.span>
            </motion.div>

            {/* Release date */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="blade-title text-6xl md:text-8xl text-white tracking-wider"
            >
              {trailerData.releaseDate}
            </motion.div>

            {/* Video placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="relative mx-auto max-w-4xl aspect-video bg-black/30 blade-border group cursor-pointer"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-20 h-20 rounded-full border-2 border-white bg-white/10 flex items-center justify-center backdrop-blur-sm"
                >
                  <div className="w-0 h-0 border-l-[20px] border-l-white border-y-[12px] border-y-transparent ml-1" />
                </motion.div>
              </div>

              {/* Video overlay UI */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                <div className="space-y-1">
                  <div className="w-16 h-1 bg-white/60" />
                  <div className="w-12 h-1 bg-white/40" />
                </div>
                <div className="blade-text text-white/70 text-sm">
                  TRAILER OFICIAL
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <div className="w-full h-1 bg-white/20">
                  <div className="w-1/4 h-full bg-white" />
                </div>
              </div>
            </motion.div>

            {/* Bottom navigation dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex justify-center space-x-2 mt-8"
            >
              {[1, 2, 3, 4, 5, 6].map((dot, index) => (
                <div
                  key={dot}
                  className={`w-2 h-2 rounded-full ${
                    index === 0 ? "bg-white" : "bg-white/30"
                  }`}
                />
              ))}
            </motion.div>
          </div>

          {/* Bottom section - Siguiente button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-8 right-8"
          >
            <div className="blade-border bg-black/50 px-6 py-3 skew-x-[15deg]">
              <span className="blade-text text-white tracking-wider inline-block skew-x-[-15deg]">
                SIGUIENTE
              </span>
            </div>
          </motion.div>

          {/* Large number overlay */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute right-20 top-1/2 transform -translate-y-1/2"
          >
            <div className="blade-title text-9xl text-white/10 leading-none">
              {trailerData.number}
            </div>
          </motion.div>

          {/* Vertical text */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute right-8 bottom-20"
          >
            <div
              className="blade-text text-white/50 text-sm tracking-widest"
              style={{ writingMode: "vertical-rl" }}
            >
              VIDEOS
            </div>
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 left-20 w-16 h-16 border border-white/20"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 left-20 w-12 h-12 border border-white/30 rotate-45"
          />
        </div>
      </div>
    </section>
  );
};

export default TrailerSection;
