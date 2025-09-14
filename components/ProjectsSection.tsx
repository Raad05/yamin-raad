"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("web");
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const categories = [
    { id: "blockchain", label: "BLOCKCHAIN" },
    { id: "web3", label: "WEB3" },
    { id: "dao", label: "DAO" },
    { id: "research", label: "RESEARCH" },
  ];

  const projects = [
    {
      id: 1,
      title: "Fincube",
      category: "dao",
      image: "/1.webp",
      description:
        "DAO governance platform for cross-border transactions with stablecoin voting",
      technologies: [
        "React.js",
        "Nest.js",
        "Solidity",
        "Hardhat",
        "The Graph",
        "k6",
      ],
      github: "https://github.com/FinCube-23/DAO-Proposal-Governance",
      demo: "https://fincube-demo.com",
      color: "from-blue-600 to-purple-800",
    },
    {
      id: 2,
      title: "EventHub",
      category: "blockchain",
      image: "/2.webp",
      description:
        "Decentralized event platform with blockchain-based ERC token ticketing",
      technologies: [
        "Next.js",
        "Solidity",
        "Hardhat",
        "Express.js",
        "Cloudinary",
      ],
      github:
        "https://github.com/haiderBukhari/Metaschool-Event-Application-R2W3.git",
      demo: "https://eventhub-demo.com",
      color: "from-green-600 to-blue-600",
    },
    {
      id: 3,
      title: "DriveChain",
      category: "blockchain",
      image: "/3.webp",
      description:
        "BRTA system redesigned as consortium blockchain for fraud prevention",
      technologies: [
        "React.js",
        "Solidity",
        "Express.js",
        "Hardhat",
        "Hyperledger Besu",
      ],
      github: "https://github.com/Raad05/brta-client.git",
      demo: "https://drivechain-demo.com",
      color: "from-pink-600 to-red-600",
    },
    {
      id: 4,
      title: "HealthChain",
      category: "research",
      image: "/4.webp",
      description:
        "Blockchain framework for medical records with transparency and traceability",
      technologies: [
        "React.js",
        "Express.js",
        "Solidity",
        "Hardhat",
        "Hyperledger Besu",
      ],
      github: "https://github.com/Raad05/lorem-ipsum-dApp.git",
      demo: "https://healthchain-demo.com",
      color: "from-purple-600 to-pink-600",
    },
  ];

  const filteredProjects = projects.filter(
    (project) => project.category === selectedCategory
  );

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
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-2 border-[#00d4ff] rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-[#00d4ff] rounded-full blade-pulse" />
            </motion.div>
            <div className="blade-text text-[#00d4ff] text-sm tracking-wider">
              PORTFOLIO SHOWCASE
            </div>
          </div>

          <h2 className="blade-title text-4xl md:text-6xl text-[#ff6b35] mb-8">
            PROJECTS
          </h2>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`blade-text text-sm tracking-wider transition-all duration-300 relative py-2 px-6 blade-border ${
                  selectedCategory === category.id
                    ? "text-[#ff6b35] blade-glow-orange bg-[#ff6b35]/10"
                    : "text-white/60 hover:text-white bg-black/20"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="blade-border bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] overflow-hidden group cursor-pointer"
                onClick={() => setSelectedProject(project.id)}
                whileHover={{ scale: 1.02 }}
              >
                {/* Project image */}
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                  {/* Overlay content */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between">
                    <div className="blade-border bg-black/70 px-3 py-1">
                      <span className="blade-text text-[#00d4ff] text-xs font-medium">
                        {selectedCategory.toUpperCase()}
                      </span>
                    </div>
                    <div className="blade-text text-white text-xs">
                      {String(project.id).padStart(2, "0")}
                    </div>
                  </div>
                </div>

                {/* Project details */}
                <div className="p-6">
                  <h3 className="blade-title text-xl text-white mb-3">
                    {project.title}
                  </h3>

                  <p className="blade-text text-white/70 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="blade-border bg-black/30 px-2 py-1 blade-text text-[#ff6b35] text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="blade-text text-white/50 text-xs">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="flex space-x-3">
                    <button className="flex-1 blade-border bg-[#00d4ff]/10 hover:bg-[#00d4ff]/20 py-2 blade-text text-[#00d4ff] text-xs font-medium transition-colors">
                      VIEW DEMO
                    </button>
                    <button className="flex-1 blade-border bg-[#ff6b35]/10 hover:bg-[#ff6b35]/20 py-2 blade-text text-[#ff6b35] text-xs font-medium transition-colors">
                      SOURCE CODE
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl w-full blade-border bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const selectedProjectData = projects.find(
                    (p) => p.id === selectedProject
                  );
                  return selectedProjectData ? (
                    <>
                      <div className="aspect-video relative">
                        <Image
                          src={selectedProjectData.image}
                          alt={selectedProjectData.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40" />

                        <button
                          onClick={() => setSelectedProject(null)}
                          className="absolute top-4 right-4 w-8 h-8 blade-border bg-black/70 text-white hover:bg-white/10 transition-colors"
                        >
                          ×
                        </button>
                      </div>

                      <div className="p-8">
                        <h3 className="blade-title text-3xl text-white mb-4">
                          {selectedProjectData.title}
                        </h3>

                        <p className="blade-text text-white/80 text-lg mb-6">
                          {selectedProjectData.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="blade-text text-white font-semibold mb-3">
                              Technologies Used:
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedProjectData.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="blade-border bg-black/30 px-3 py-1 blade-text text-[#00d4ff] text-sm"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex space-x-4">
                            <button className="flex-1 blade-border bg-[#00d4ff]/20 hover:bg-[#00d4ff]/30 py-3 blade-text text-[#00d4ff] font-medium transition-colors">
                              LIVE DEMO
                            </button>
                            <button className="flex-1 blade-border bg-[#ff6b35]/20 hover:bg-[#ff6b35]/30 py-3 blade-text text-[#ff6b35] font-medium transition-colors">
                              GITHUB
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : null;
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectsSection;
