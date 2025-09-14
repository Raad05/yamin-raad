"use client";

import { motion } from "motion/react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const EducationSection = () => {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.3 });
  const educationData = [
    {
      id: 1,
      degree: "Bachelor of Science in Computer Science",
      institution: "BRAC University",
      year: "Jan 2020 - Dec 2023",
      focus: "Software Engineering & Blockchain Technology",
      description:
        "Comprehensive study in Data Structures, Algorithms, Database Systems, Operating Systems, Compiler Design, Computer Networks, Blockchain and Cryptocurrencies, Machine Learning/AI.",
      color: "from-[#ff6b35] to-[#d63447]",
    },
  ];

  return (
    <section ref={ref} className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-4 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-2 border-[#ff6b35] rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-[#ff6b35] rounded-full blade-pulse" />
            </motion.div>
            <div className="blade-text text-[#ff6b35] text-sm tracking-wider">
              ACADEMIC JOURNEY
            </div>
          </div>

          <h2 className="blade-title text-4xl md:text-6xl text-[#00d4ff] mb-8">
            EDUCATION
          </h2>

          <p className="blade-text text-white/70 text-lg max-w-2xl mx-auto">
            Building expertise through rigorous academic training and continuous
            learning
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="space-y-12">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col lg:flex-row items-center gap-8 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline indicator */}
              <div className="flex flex-col items-center lg:w-24">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                  className="w-16 h-16 rounded-full blade-border bg-gradient-to-br from-[#0a0e1a] to-[#1a2332] flex items-center justify-center relative"
                >
                  <div className="w-8 h-8 bg-[#ff6b35] rounded-full blade-pulse" />
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#00d4ff] rounded-full blade-pulse" />
                </motion.div>
                {index < educationData.length - 1 && (
                  <div className="w-0.5 h-12 bg-gradient-to-b from-[#ff6b35] to-transparent mt-4" />
                )}
              </div>

              {/* Education card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex-1 blade-border p-8 bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] relative overflow-hidden"
              >
                {/* Background gradient overlay */}
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${edu.color} opacity-10 rounded-full blur-xl`}
                />

                <div className="relative z-10">
                  {/* Year badge */}
                  <div className="inline-block blade-border bg-black/50 px-4 py-2 mb-4">
                    <span className="blade-text text-[#00d4ff] font-medium text-sm tracking-wider">
                      {edu.year}
                    </span>
                  </div>

                  {/* Degree */}
                  <h3 className="blade-title text-2xl md:text-3xl text-white mb-2">
                    {edu.degree}
                  </h3>

                  {/* Institution */}
                  <div className="blade-text text-[#ff6b35] font-semibold text-xl mb-2">
                    {edu.institution}
                  </div>

                  {/* Focus area */}
                  <div className="blade-text text-[#00d4ff] font-medium mb-4">
                    Focus: {edu.focus}
                  </div>

                  {/* Description */}
                  <p className="blade-text text-white/80 leading-relaxed">
                    {edu.description}
                  </p>

                  {/* Decorative elements */}
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex space-x-2">
                      <div className="w-12 h-1 bg-[#ff6b35] blade-glow-orange" />
                      <div className="w-8 h-1 bg-[#00d4ff]/50" />
                      <div className="w-16 h-1 bg-[#ff6b35]/30" />
                    </div>
                    <div className="blade-text text-[#00d4ff]/60 text-xs">
                      EDU-{String(edu.id).padStart(2, "0")}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional certifications section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 text-center"
        >
          <h3 className="blade-title text-2xl text-white mb-8">
            ADDITIONAL CERTIFICATIONS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              "AWS Solutions Architect",
              "Google Cloud Professional",
              "Microsoft Azure Fundamentals",
            ].map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                className="blade-border bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] p-6"
              >
                <div className="w-8 h-8 bg-[#00d4ff] rounded-full mx-auto mb-4 blade-pulse" />
                <span className="blade-text text-white/80">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-[#ff6b35]/20 rotate-45" />
      <div className="absolute bottom-20 right-10 w-24 h-24 border border-[#00d4ff]/20 rotate-12" />
    </section>
  );
};

export default EducationSection;
