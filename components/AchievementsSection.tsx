"use client";

import { motion } from "motion/react";

const AchievementsSection = () => {
  const achievementCategories = [
    {
      title: "Competition Awards",
      icon: "🏆",
      color: "from-[#ff6b35] to-[#d63447]",
      items: [
        {
          title: "Finalist - International Blockchain Olympiad 2024",
          organization: "IBCOL",
          description:
            "Finalist in International Blockchain Olympiad held in Amsterdam, Netherlands",
          year: "2024",
        },
        {
          title: "Honorable Mention - National Blockchain Olympiad 2024",
          organization: "BCOLBD",
          description:
            "Recognized for outstanding performance in National Blockchain Olympiad",
          year: "2024",
        },
        {
          title: "Winner - Road to Web3 Cohort II",
          organization: "MetaSchool",
          description: "Winner of prestigious Web3 development program",
          year: "2024",
        },
        {
          title: "Bronze Medalist - International Blockchain Olympiad 2022",
          organization: "IBCOL",
          description: "Bronze medal in International Blockchain Olympiad",
          year: "2022",
        },
      ],
    },
    {
      title: "Hackathon & Competition Success",
      icon: "�",
      color: "from-[#00d4ff] to-[#6c5ce7]",
      items: [
        {
          title: "Finalist - HackTheVerse 2023",
          organization: "IIT, DU",
          description: "Finalist in Cefalo Presents ITVerse hackathon",
          year: "2023",
        },
        {
          title: "Finalist - National Blockchain Olympiad 2023",
          organization: "BCOLBD",
          description: "Finalist in National Blockchain Olympiad",
          year: "2023",
        },
        {
          title: "Regional Champion - BDApps National Hackathon 2022",
          organization: "BDApps",
          description: "Regional champion in national hackathon competition",
          year: "2022",
        },
        {
          title: "Champion - Odommo'50 Super TechFest 2022",
          organization: "BRAC University",
          description: "Champion in university tech festival",
          year: "2022",
        },
      ],
    },
    {
      title: "Professional Certifications",
      icon: "📜",
      color: "from-[#fdcb6e] to-[#ff6b35]",
      items: [
        {
          title: "Fundamentals of Zero-Knowledge Proofs",
          organization: "Cyfrin Updraft",
          description:
            "Advanced certification in Zero-Knowledge Proof fundamentals",
          year: "2024",
        },
        {
          title: "Solidity Smart Contract Development",
          organization: "Cyfrin Updraft",
          description: "Comprehensive Solidity development certification",
          year: "2024",
        },
        {
          title: "JavaScript Algorithms and Data Structures",
          organization: "FreeCodeCamp",
          description:
            "Full certification in JavaScript algorithms and data structures",
          year: "2023",
        },
        {
          title: "Build on Internet Computer with ICP Rust CDK",
          organization: "Rise In",
          description:
            "Specialized certification in ICP blockchain development",
          year: "2024",
        },
      ],
    },
    {
      title: "Publications & Research Impact",
      icon: "🌟",
      color: "from-[#a29bfe] to-[#6c5ce7]",
      items: [
        {
          title: "Published Research Paper",
          organization: "WETSEB 2025",
          description:
            "HealthChain: A Blockchain-Based Framework for Electronic Health Record Management System",
          year: "2025",
        },
        {
          title: "Undergraduate Thesis Completion",
          organization: "BRAC University",
          description:
            "Synthetic Population Simulator using ML and census data",
          year: "2023",
        },
        {
          title: "Satellite Technology Research",
          organization: "LaSSET",
          description: "LoRa-based satellite communication module development",
          year: "2022",
        },
      ],
    },
  ];

  const impactStats = [
    { label: "Competition Awards", value: "8+", color: "text-[#ff6b35]" },
    { label: "Certifications", value: "4+", color: "text-[#00d4ff]" },
    { label: "Students Mentored", value: "20+", color: "text-[#a29bfe]" },
    {
      label: "Publications",
      value: "1",
      color: "text-[#fdcb6e]",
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
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-2 border-[#fdcb6e] rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-[#fdcb6e] rounded-full blade-pulse" />
            </motion.div>
            <div className="blade-text text-[#fdcb6e] text-sm tracking-wider">
              RECOGNITION & IMPACT
            </div>
          </div>

          <h2 className="blade-title text-4xl md:text-6xl text-[#00d4ff] mb-8">
            ACHIEVEMENTS
          </h2>

          <p className="blade-text text-white/70 text-lg max-w-2xl mx-auto">
            Recognition for excellence in research, leadership, and community
            contributions
          </p>
        </motion.div>

        {/* Impact statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {impactStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="blade-border bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] p-6 text-center relative overflow-hidden"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
                className={`blade-title text-3xl ${stat.color} mb-2`}
              >
                {stat.value}
              </motion.div>
              <div className="blade-text text-white/70 text-sm">
                {stat.label}
              </div>

              {/* Decorative element */}
              <div className="absolute top-2 right-2 w-6 h-6 border border-white/10 rotate-45" />
            </motion.div>
          ))}
        </motion.div>

        {/* Achievement categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {achievementCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 + categoryIndex * 0.2 }}
              className="space-y-6"
            >
              {/* Category header */}
              <div className="blade-border p-6 bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] relative overflow-hidden">
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${category.color}`}
                />

                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{category.icon}</div>
                  <h3 className="blade-title text-2xl text-white">
                    {category.title}
                  </h3>
                </div>
              </div>

              {/* Category items */}
              <div className="space-y-4">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 1 + categoryIndex * 0.2 + itemIndex * 0.1,
                    }}
                    className="blade-border p-6 bg-gradient-to-br from-[#1a2332]/80 to-[#0a0e1a]/80 relative group hover:from-[#1a2332] hover:to-[#0a0e1a] transition-all duration-300"
                  >
                    {/* Year indicator */}
                    <div className="absolute top-4 right-4">
                      <div className="blade-border bg-black/50 px-3 py-1">
                        <span className="blade-text text-[#00d4ff] text-xs font-medium">
                          {item.year}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="blade-title text-lg text-white group-hover:text-[#ff6b35] transition-colors">
                        {item.title}
                      </h4>

                      <div className="blade-text text-[#00d4ff] font-medium">
                        {item.organization}
                      </div>

                      <p className="blade-text text-white/70 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Achievement indicator */}
                    <div className="absolute bottom-4 right-4">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: itemIndex * 0.3,
                        }}
                        className="w-3 h-3 bg-[#ff6b35] rounded-full blade-pulse"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-16 text-center"
        >
          <div className="blade-border bg-gradient-to-r from-[#1a2332] to-[#0a0e1a] p-8 max-w-2xl mx-auto">
            <h3 className="blade-title text-2xl text-white mb-4">
              Ready to Collaborate?
            </h3>
            <p className="blade-text text-white/80 mb-6">
              Let&apos;s work together on innovative projects that make a real
              impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="blade-border bg-[#ff6b35]/20 hover:bg-[#ff6b35]/30 py-3 px-6 blade-text text-[#ff6b35] font-medium transition-colors">
                VIEW PROJECTS
              </button>
              <button className="blade-border bg-[#00d4ff]/20 hover:bg-[#00d4ff]/30 py-3 px-6 blade-text text-[#00d4ff] font-medium transition-colors">
                GET IN TOUCH
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-40 left-8 w-32 h-32 border border-[#fdcb6e]/20 rotate-45" />
      <div className="absolute bottom-40 right-8 w-28 h-28 border border-[#ff6b35]/20 rotate-12" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-[#00d4ff]/20 rotate-45" />
    </section>
  );
};

export default AchievementsSection;
