"use client";

import { motion } from "motion/react";

const WorkExperienceSection = () => {
  const experiences = [
    {
      id: 1,
      company: "Brain Station 23",
      position: "Software Engineer I",
      duration: "Sep 2024 - Present",
      location: "Dhaka, Bangladesh",
      type: "Full-time",
      description:
        "Developing blockchain applications and smart contracts on ICP mainnet. Building DAO-powered solutions for financial services and cross-border transactions.",
      achievements: [
        "Deployed Rust-based smart contracts on ICP mainnet",
        "Co-developed DAO-powered PoC for financial service providers",
        "Engineered Web3 proxy service for DAO operations",
        "Built modular Solidity smart contracts with Hardhat and Foundry",
        "Automated deployments with CI/CD pipelines using GitHub Actions",
        "Implemented K6 load testing and Grafana monitoring",
      ],
      technologies: [
        "Rust",
        "Solidity",
        "React",
        "Node.js",
        "ICP",
        "Hardhat",
        "K6",
        "Grafana",
      ],
      color: "from-[#ff6b35] to-[#d63447]",
      progress: 100,
    },
    {
      id: 2,
      company: "Grameen Communications",
      position: "Blockchain Developer Intern",
      duration: "Jun 2023 - Jul 2023",
      location: "Dhaka, Bangladesh",
      type: "Internship",
      description:
        "Analyzed micro-finance systems and developed blockchain solutions for enhanced security. Built EVM smart contracts for private permissioned blockchain.",
      achievements: [
        "Analyzed existing micro-finance systems for blockchain integration",
        "Built EVM smart contracts with gas optimizations",
        "Contributed to full-stack MVP development",
        "Presented blockchain micro-finance solution to investors",
      ],
      technologies: [
        "Solidity",
        "JavaScript",
        "React",
        "Node.js",
        "Blockchain",
      ],
      color: "from-[#00d4ff] to-[#6c5ce7]",
      progress: 85,
    },
    {
      id: 3,
      company: "ZEROOZEN",
      position: "Software Engineer - Part-time",
      duration: "Nov 2022 - May 2023",
      location: "Dhaka, Bangladesh",
      type: "Part-time",
      description:
        "Developed and maintained company web platform. Built custom IoT monitoring dashboards for real-time data visualization and device tracking.",
      achievements: [
        "Developed user-friendly frontend for company platform",
        "Built custom IoT monitoring dashboards",
        "Integrated Google Maps Geolocation API",
        "Implemented real-time data visualization features",
      ],
      technologies: [
        "JavaScript",
        "React",
        "Node.js",
        "Google Maps API",
        "IoT",
      ],
      color: "from-[#fdcb6e] to-[#ff6b35]",
      progress: 70,
    },
  ];

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-4 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-2 border-[#ff6b35] rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-[#ff6b35] rounded-full blade-pulse" />
            </motion.div>
            <div className="blade-text text-[#ff6b35] text-sm tracking-wider">
              PROFESSIONAL JOURNEY
            </div>
          </div>

          <h2 className="blade-title text-4xl md:text-6xl text-[#00d4ff] mb-8">
            WORK EXPERIENCE
          </h2>

          <p className="blade-text text-white/70 text-lg max-w-2xl mx-auto">
            Building innovative solutions across diverse industries and
            technologies
          </p>
        </motion.div>

        {/* Progress Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-12"
        >
          <div className="relative">
            {/* Progress bar background */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/20 transform -translate-y-1/2" />

            {/* Animated progress line */}
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, delay: 0.5 }}
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-[#ff6b35] to-[#00d4ff] transform -translate-y-1/2"
            />

            {/* Progress indicators */}
            <div className="relative flex justify-between">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-gradient-to-r ${exp.color} border-2 border-white blade-glow`}
                  />
                  <div className="blade-text text-white/60 text-xs mt-2 text-center">
                    {exp.duration.split(" - ")[0]}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
              className={`flex flex-col lg:flex-row gap-8 items-start ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Experience progress indicator */}
              <div className="lg:w-32 flex flex-col items-center">
                <motion.div
                  className="w-24 h-24 rounded-full blade-border bg-gradient-to-br from-[#0a0e1a] to-[#1a2332] flex items-center justify-center relative"
                  whileHover={{ scale: 1.1 }}
                >
                  {/* Circular progress */}
                  <svg className="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="3"
                      fill="none"
                    />
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="#ff6b35"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: exp.progress / 100 }}
                      transition={{ duration: 2, delay: 1 + index * 0.2 }}
                      className="blade-glow-orange"
                      style={{
                        strokeDasharray: "220",
                        strokeDashoffset: "220",
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="blade-text text-[#ff6b35] font-bold text-sm">
                      {exp.progress}%
                    </span>
                  </div>
                </motion.div>
                <div className="blade-text text-[#00d4ff] text-xs mt-2 text-center">
                  CAREER PROGRESS
                </div>
              </div>

              {/* Experience details */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="flex-1 blade-border p-8 bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] relative overflow-hidden"
              >
                {/* Background decoration */}
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${exp.color} opacity-5 rounded-full blur-xl`}
                />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between mb-6">
                    <div>
                      <h3 className="blade-title text-2xl text-white mb-2">
                        {exp.position}
                      </h3>
                      <div className="blade-text text-[#ff6b35] font-semibold text-lg">
                        {exp.company}
                      </div>
                      <div className="blade-text text-white/60 text-sm">
                        {exp.location} • {exp.type}
                      </div>
                    </div>

                    <div className="blade-border bg-black/50 px-4 py-2">
                      <span className="blade-text text-[#00d4ff] font-medium text-sm">
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="blade-text text-white/80 leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  {/* Key Achievements */}
                  <div className="mb-6">
                    <h4 className="blade-text text-white font-semibold mb-3">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <motion.li
                          key={achIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: 1.2 + index * 0.2 + achIndex * 0.1,
                          }}
                          className="flex items-start space-x-3"
                        >
                          <div className="w-2 h-2 bg-[#00d4ff] rounded-full mt-2 blade-pulse" />
                          <span className="blade-text text-white/70 text-sm">
                            {achievement}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <h4 className="blade-text text-white font-semibold mb-3">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.2,
                            delay: 1.5 + index * 0.2 + techIndex * 0.05,
                          }}
                          className="blade-border bg-black/30 px-3 py-1 blade-text text-[#ff6b35] text-xs font-medium"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Footer stats */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="blade-text text-[#00d4ff]/60 text-xs">
                      EXP-{String(exp.id).padStart(2, "0")}
                    </div>
                    <div className="flex space-x-2">
                      <div className="w-8 h-1 bg-[#ff6b35] blade-glow-orange" />
                      <div className="w-6 h-1 bg-[#00d4ff]/50" />
                      <div className="w-10 h-1 bg-[#ff6b35]/30" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-32 left-8 w-24 h-24 border border-[#ff6b35]/20 rotate-45" />
      <div className="absolute bottom-32 right-8 w-32 h-32 border border-[#00d4ff]/20 rotate-12" />
    </section>
  );
};

export default WorkExperienceSection;
