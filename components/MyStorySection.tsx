"use client";

import { motion } from "motion/react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const MyStorySection = () => {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center relative px-4"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a] via-[#1a2332] to-[#0a0e1a]" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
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
              PERSONAL JOURNEY
            </div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="blade-title text-4xl md:text-6xl text-white mb-6"
          >
            MY STORY
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="space-y-6 blade-text text-white/80 text-lg leading-relaxed"
          >
            <p>
              My journey into blockchain and software engineering began during
              my university years at BRAC University. From participating in
              robotics competitions to building{" "}
              <span className="text-[#ff6b35] font-semibold">
                revolutionary blockchain solutions
              </span>{" "}
              for healthcare and finance, I&apos;ve been driven by the vision of
              creating decentralized systems that empower people.
            </p>

            <p>
              Through multiple competition wins, research publications, and
              industry experience at Brain Station 23, I&apos;ve specialized in
              blockchain development, smart contracts, and learning, and
              research. My passion lies in
              <span className="text-[#00d4ff] font-semibold">
                {" "}
                bridging the gap
              </span>{" "}
              between theoretical research and practical applications that make
              a real-world impact.
            </p>

            <p>
              Today, I continue to push boundaries, whether through innovative
              research, collaborative projects, or mentoring the next generation
              of technologists.
            </p>
          </motion.div>

          {/* Personal stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-3 gap-6 mt-8"
          >
            <div className="text-center">
              <div className="blade-title text-2xl text-[#ff6b35]">5+</div>
              <div className="blade-text text-white/60 text-sm">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="blade-title text-2xl text-[#00d4ff]">20+</div>
              <div className="blade-text text-white/60 text-sm">
                Projects Completed
              </div>
            </div>
            <div className="text-center">
              <div className="blade-title text-2xl text-[#ff6b35]">10+</div>
              <div className="blade-text text-white/60 text-sm">
                Publications
              </div>
            </div>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="h-0.5 bg-gradient-to-r from-[#00d4ff] to-transparent"
          />
        </motion.div>

        {/* Right side - Visual element */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          <div className="relative blade-border p-6 bg-gradient-to-br from-[#1a2332] to-[#0a0e1a]">
            {/* Timeline visualization */}
            <div className="space-y-8">
              {[
                {
                  year: "2019",
                  title: "Started Journey",
                  color: "bg-[#ff6b35]",
                },
                {
                  year: "2021",
                  title: "First Research",
                  color: "bg-[#00d4ff]",
                },
                {
                  year: "2023",
                  title: "Industry Experience",
                  color: "bg-[#ff6b35]",
                },
                { year: "2025", title: "Current Focus", color: "bg-[#00d4ff]" },
              ].map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="flex items-center space-x-4"
                >
                  <div
                    className={`w-4 h-4 ${item.color} rounded-full blade-pulse`}
                  />
                  <div className="flex-1">
                    <div className="blade-text text-white font-semibold">
                      {item.title}
                    </div>
                    <div className="blade-text text-white/60 text-sm">
                      {item.year}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tech interface elements */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="space-y-1">
                <div className="w-16 h-1 bg-[#00d4ff] blade-pulse" />
                <div className="w-12 h-1 bg-[#ff6b35]/50" />
                <div className="w-20 h-1 bg-[#00d4ff]/30" />
              </div>
              <div className="blade-text text-[#00d4ff] text-xs">
                PROFILE: ACTIVE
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
          PERSONAL JOURNEY
        </div>
      </motion.div>
    </section>
  );
};

export default MyStorySection;
