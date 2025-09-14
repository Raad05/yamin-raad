"use client";

import { motion } from "motion/react";

const ResearchExperienceSection = () => {
  const researchProjects = [
    {
      id: 1,
      title: "Synthetic Population Simulator Development",
      institution: "School of Data and Sciences, BRAC University",
      duration: "Sep 2022 - Sep 2023",
      role: "Undergraduate Thesis Researcher",
      collaborators: ["Dr. Thesis Supervisor"],
      status: "Completed",
      description:
        "Developed an open-source synthetic population simulator using census datasets and machine learning models for demographic analysis.",
      outcomes: [
        "Analyzed existing research on census datasets",
        "Generated statistical analysis reports for ML model training",
        "Utilized predictive models on HERE platform for US regions",
        "Created robust ML models on weighted datasets",
      ],
      technologies: [
        "Python",
        "Machine Learning",
        "Statistical Analysis",
        "HERE Platform",
      ],
      funding: "University Research Program",
      color: "from-[#ff6b35] to-[#d63447]",
    },
    {
      id: 2,
      title: "LoRa-based Satellite Communication Module",
      institution:
        "Laboratory of Space System Engineering and Technology (LaSSET)",
      duration: "Jan 2022 - Dec 2022",
      role: "Research Assistant",
      collaborators: ["LaSSET Team"],
      status: "Completed",
      description:
        "Developed a LoRa-based store-forwarding communication module for satellite training kit using embedded systems protocols.",
      outcomes: [
        "Implemented UART, I2C, and SPI protocols for satellite communication",
        "Conducted R&D on distance calibration and system interfacing",
        "Ensured reliable data transmission between satellite subsystems",
        "Successfully integrated module with existing satellite systems",
      ],
      technologies: ["LoRa", "UART", "I2C", "SPI", "Embedded Systems", "C/C++"],
      funding: "Laboratory Research Grant",
      color: "from-[#00d4ff] to-[#6c5ce7]",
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
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-2 border-[#a29bfe] rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-[#a29bfe] rounded-full blade-pulse" />
            </motion.div>
            <div className="blade-text text-[#a29bfe] text-sm tracking-wider">
              SCIENTIFIC CONTRIBUTIONS
            </div>
          </div>

          <h2 className="blade-title text-4xl md:text-6xl text-[#00d4ff] mb-8">
            RESEARCH EXPERIENCE
          </h2>

          <p className="blade-text text-white/70 text-lg max-w-2xl mx-auto">
            Advancing the frontiers of computer science through innovative
            research and collaboration
          </p>
        </motion.div>

        {/* Research Projects */}
        <div className="space-y-12">
          {researchProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              className="blade-border p-8 bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] relative overflow-hidden"
            >
              {/* Status indicator */}
              <div className="absolute top-4 right-4">
                <div
                  className={`blade-border px-3 py-1 ${
                    project.status === "Ongoing"
                      ? "bg-[#00d4ff]/20 border-[#00d4ff]/50"
                      : "bg-[#ff6b35]/20 border-[#ff6b35]/50"
                  }`}
                >
                  <span
                    className={`blade-text text-xs font-medium ${
                      project.status === "Ongoing"
                        ? "text-[#00d4ff]"
                        : "text-[#ff6b35]"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Background decoration */}
              <div
                className={`absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr ${project.color} opacity-5 rounded-full blur-2xl`}
              />

              <div className="relative z-10">
                {/* Project header */}
                <div className="mb-6">
                  <h3 className="blade-title text-2xl md:text-3xl text-white mb-3">
                    {project.title}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="blade-text text-[#ff6b35] font-semibold">
                        {project.institution}
                      </div>
                      <div className="blade-text text-white/60 text-sm">
                        {project.role} • {project.duration}
                      </div>
                    </div>
                    <div>
                      <div className="blade-text text-[#00d4ff] font-medium">
                        Funding: {project.funding}
                      </div>
                    </div>
                  </div>

                  {/* Collaborators */}
                  <div className="mb-4">
                    <span className="blade-text text-white/80 text-sm">
                      Collaborators: {project.collaborators.join(", ")}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="blade-text text-white/80 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Research outcomes */}
                <div className="mb-6">
                  <h4 className="blade-text text-white font-semibold mb-3">
                    Key Outcomes & Impact:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {project.outcomes.map((outcome, outcomeIndex) => (
                      <motion.div
                        key={outcomeIndex}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.5 + index * 0.3 + outcomeIndex * 0.1,
                        }}
                        className="blade-border bg-black/30 p-4"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-[#a29bfe] rounded-full mt-2 blade-pulse" />
                          <span className="blade-text text-white/70 text-sm">
                            {outcome}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Technologies used */}
                <div className="mb-6">
                  <h4 className="blade-text text-white font-semibold mb-3">
                    Research Tools & Technologies:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.2,
                          delay: 0.8 + index * 0.3 + techIndex * 0.05,
                        }}
                        className="blade-border bg-gradient-to-r from-[#a29bfe]/20 to-[#00d4ff]/20 px-3 py-1 blade-text text-[#a29bfe] text-xs font-medium"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Project metrics */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="blade-title text-lg text-[#ff6b35]">
                        {project.collaborators.length}
                      </div>
                      <div className="blade-text text-white/60 text-xs">
                        Collaborators
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="blade-title text-lg text-[#00d4ff]">
                        {project.outcomes.length}
                      </div>
                      <div className="blade-text text-white/60 text-xs">
                        Outcomes
                      </div>
                    </div>
                  </div>

                  <div className="blade-text text-[#a29bfe]/60 text-xs">
                    RES-{String(project.id).padStart(2, "0")}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Research impact summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 text-center"
        >
          <h3 className="blade-title text-2xl text-white mb-8">
            RESEARCH IMPACT
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: "Publications", value: "15+", color: "text-[#ff6b35]" },
              { label: "Citations", value: "250+", color: "text-[#00d4ff]" },
              { label: "Conferences", value: "12", color: "text-[#a29bfe]" },
              { label: "Patents", value: "3", color: "text-[#ff6b35]" },
            ].map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.7 + index * 0.1 }}
                className="blade-border bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] p-6"
              >
                <div className={`blade-title text-3xl ${metric.color} mb-2`}>
                  {metric.value}
                </div>
                <div className="blade-text text-white/80 text-sm">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-40 right-16 w-28 h-28 border border-[#a29bfe]/20 rotate-12" />
      <div className="absolute bottom-40 left-16 w-24 h-24 border border-[#ff6b35]/20 rotate-45" />
    </section>
  );
};

export default ResearchExperienceSection;
