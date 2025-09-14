"use client";

import { motion } from "motion/react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const SkillsSection = () => {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });
  const skillCategories = [
    {
      title: "Languages & Scripts",
      icon: "⚡",
      skills: [
        { name: "JavaScript/TypeScript", level: 95, color: "bg-[#ff6b35]" },
        { name: "Python", level: 90, color: "bg-[#00d4ff]" },
        { name: "Solidity", level: 92, color: "bg-[#ff6b35]" },
        { name: "Rust", level: 85, color: "bg-[#00d4ff]" },
        { name: "SQL/NoSQL", level: 88, color: "bg-[#ff6b35]" },
        { name: "Noir", level: 75, color: "bg-[#00d4ff]" },
      ],
    },
    {
      title: "Frameworks & Libraries",
      icon: "🔧",
      skills: [
        { name: "React.js", level: 95, color: "bg-[#00d4ff]" },
        { name: "Node.js", level: 90, color: "bg-[#ff6b35]" },
        { name: "PostgreSQL", level: 88, color: "bg-[#00d4ff]" },
        { name: "GraphQL", level: 85, color: "bg-[#ff6b35]" },
        { name: "MongoDB", level: 87, color: "bg-[#00d4ff]" },
        { name: "Hardhat", level: 93, color: "bg-[#ff6b35]" },
        { name: "Prisma", level: 85, color: "bg-[#00d4ff]" },
      ],
    },
    {
      title: "Blockchain & Web3",
      icon: "🔗",
      skills: [
        { name: "Smart Contracts", level: 95, color: "bg-[#ff6b35]" },
        { name: "Ethereum/EVM", level: 90, color: "bg-[#00d4ff]" },
        { name: "Hyperledger Besu", level: 88, color: "bg-[#ff6b35]" },
        { name: "The Graph", level: 85, color: "bg-[#00d4ff]" },
        { name: "Web3 Integration", level: 92, color: "bg-[#ff6b35]" },
        { name: "Zero-Knowledge Proofs", level: 80, color: "bg-[#00d4ff]" },
      ],
    },
    {
      title: "Development Tools",
      icon: "🛠️",
      skills: [
        { name: "Git/GitHub", level: 95, color: "bg-[#00d4ff]" },
        { name: "Docker", level: 88, color: "bg-[#ff6b35]" },
        { name: "Linux/UNIX", level: 90, color: "bg-[#00d4ff]" },
        { name: "GitHub Actions", level: 87, color: "bg-[#ff6b35]" },
        { name: "K6 Load Testing", level: 85, color: "bg-[#00d4ff]" },
        { name: "Grafana", level: 83, color: "bg-[#ff6b35]" },
      ],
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
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-2 border-[#00d4ff] rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-[#00d4ff] rounded-full blade-pulse" />
            </motion.div>
            <div className="blade-text text-[#00d4ff] text-sm tracking-wider">
              TECHNICAL EXPERTISE
            </div>
          </div>

          <h2 className="blade-title text-4xl md:text-6xl text-[#ff6b35] mb-8">
            DEVELOPMENT SKILLSET
          </h2>

          <p className="blade-text text-white/70 text-lg max-w-2xl mx-auto">
            Comprehensive technical skills across modern development stacks and
            emerging technologies
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              className="blade-border p-8 bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] relative overflow-hidden"
            >
              {/* Category header */}
              <div className="flex items-center space-x-4 mb-8">
                <div className="text-2xl">{category.icon}</div>
                <h3 className="blade-title text-xl text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills list */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: categoryIndex * 0.2 + skillIndex * 0.1,
                    }}
                    className="space-y-2"
                  >
                    {/* Skill name and percentage */}
                    <div className="flex justify-between items-center">
                      <span className="blade-text text-white/90 font-medium">
                        {skill.name}
                      </span>
                      <span className="blade-text text-[#00d4ff] text-sm font-bold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full bg-black/50 h-2 rounded-full blade-border overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{
                          duration: 1.5,
                          delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.5,
                          ease: "easeOut",
                        }}
                        className={`h-full ${skill.color} blade-glow relative`}
                      >
                        <motion.div
                          animate={{ x: [0, 10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute right-0 top-0 bottom-0 w-4 bg-white/30"
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Category stats */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="blade-text text-white/60">
                    Skills: {category.skills.length}
                  </span>
                  <span className="blade-text text-[#ff6b35]">
                    Avg:{" "}
                    {Math.round(
                      category.skills.reduce(
                        (acc, skill) => acc + skill.level,
                        0
                      ) / category.skills.length
                    )}
                    %
                  </span>
                </div>
              </div>

              {/* Decorative corner element */}
              <div className="absolute top-4 right-4">
                <div className="w-8 h-8 border border-[#ff6b35]/30 rotate-45 bg-black/20" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional skills overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 text-center"
        >
          <h3 className="blade-title text-2xl text-white mb-8">
            ADDITIONAL COMPETENCIES
          </h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              "Agile/Scrum",
              "System Design",
              "Database Design",
              "API Development",
              "Security Best Practices",
              "Performance Optimization",
              "Code Review",
              "Technical Leadership",
              "Mentoring",
              "Research & Development",
            ].map((competency, index) => (
              <motion.div
                key={competency}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 1.4 + index * 0.05 }}
                className="blade-border bg-gradient-to-r from-[#1a2332] to-[#0a0e1a] px-4 py-2 hover:from-[#ff6b35]/20 hover:to-[#00d4ff]/20 transition-all duration-300 cursor-default"
              >
                <span className="blade-text text-white/80 text-sm">
                  {competency}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-40 left-16 w-24 h-24 border border-[#00d4ff]/20 rotate-12" />
      <div className="absolute bottom-40 right-16 w-32 h-32 border border-[#ff6b35]/20 rotate-45" />
    </section>
  );
};

export default SkillsSection;
