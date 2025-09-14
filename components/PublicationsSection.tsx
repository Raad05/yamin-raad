"use client";

import { motion } from "motion/react";

const PublicationsSection = () => {
  const publications = [
    {
      id: 1,
      title:
        "HealthChain: A Blockchain-Based Framework for Electronic Health Record Management System",
      authors: [
        "Farin, M. A.",
        "Sikder, S.",
        "Raad, A. Y.",
        "Ahmed, M. T.",
        "Tahlil, T.",
      ],
      venue:
        "Proceedings of the 5th International Workshop on Emerging Trends in Software Engineering for Blockchain (WETSEB 2025)",
      year: "2025",
      type: "Conference",
      status: "Published",
      citations: 2,
      abstract:
        "This paper presents HealthChain, a comprehensive blockchain-based framework designed to revolutionize electronic health record management systems. The framework ensures data integrity, patient privacy, and interoperability across healthcare institutions while maintaining compliance with healthcare regulations.",
      keywords: [
        "Blockchain",
        "Healthcare",
        "Electronic Health Records",
        "Privacy",
        "Interoperability",
      ],
      doi: "https://www.computer.org/csdl/proceedings-article/wetseb/2025/019400a026/27Hvw6aYHbG",
      color: "from-[#ff6b35] to-[#d63447]",
    },
  ];

  const publicationStats = {
    totalPapers: publications.length,
    totalCitations: publications.reduce((sum, pub) => sum + pub.citations, 0),
    hIndex: 3,
    conferences: publications.filter((p) => p.type === "Conference").length,
    journals: publications.filter((p) => p.type === "Journal").length,
  };

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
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
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-2 border-[#a29bfe] rounded-full flex items-center justify-center"
            >
              <div className="w-6 h-6 bg-[#a29bfe] rounded-full blade-pulse" />
            </motion.div>
            <div className="blade-text text-[#a29bfe] text-sm tracking-wider">
              ACADEMIC CONTRIBUTIONS
            </div>
          </div>

          <h2 className="blade-title text-4xl md:text-6xl text-[#00d4ff] mb-8">
            PUBLICATIONS
          </h2>

          <p className="blade-text text-white/70 text-lg max-w-2xl mx-auto">
            Peer-reviewed research publications in top-tier venues
          </p>
        </motion.div>

        {/* Publication stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12"
        >
          {[
            {
              label: "Papers",
              value: publicationStats.totalPapers,
              color: "text-[#ff6b35]",
            },
            {
              label: "Citations",
              value: publicationStats.totalCitations,
              color: "text-[#00d4ff]",
            },
            {
              label: "H-Index",
              value: publicationStats.hIndex,
              color: "text-[#a29bfe]",
            },
            {
              label: "Conferences",
              value: publicationStats.conferences,
              color: "text-[#ff6b35]",
            },
            {
              label: "Journals",
              value: publicationStats.journals,
              color: "text-[#00d4ff]",
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="blade-border bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] p-4 text-center"
            >
              <div className={`blade-title text-2xl ${stat.color} mb-1`}>
                {stat.value}
              </div>
              <div className="blade-text text-white/70 text-xs">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Publications list */}
        <div className="space-y-6">
          {publications.map((pub, index) => (
            <motion.div
              key={pub.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
              className="blade-border p-6 bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] relative overflow-hidden group hover:scale-[1.01] transition-transform"
            >
              {/* Status indicator */}
              <div className="absolute top-4 right-4">
                <div
                  className={`blade-border px-3 py-1 ${
                    pub.status === "Published"
                      ? "bg-[#00d4ff]/20 border-[#00d4ff]/50"
                      : "bg-[#fdcb6e]/20 border-[#fdcb6e]/50"
                  }`}
                >
                  <span
                    className={`blade-text text-xs font-medium ${
                      pub.status === "Published"
                        ? "text-[#00d4ff]"
                        : "text-[#fdcb6e]"
                    }`}
                  >
                    {pub.status}
                  </span>
                </div>
              </div>

              {/* Background decoration */}
              <div
                className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl ${pub.color} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`}
              />

              <div className="relative z-10">
                {/* Publication header */}
                <div className="mb-4">
                  <h3 className="blade-title text-xl md:text-2xl text-white mb-2 leading-tight">
                    {pub.title}
                  </h3>

                  <div className="blade-text text-white/80 text-sm mb-2">
                    <strong>Authors:</strong> {pub.authors.join(", ")}
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="blade-text text-[#ff6b35] font-medium">
                      {pub.venue} ({pub.year})
                    </div>
                    <div className="blade-text text-[#00d4ff]">{pub.type}</div>
                    {pub.citations > 0 && (
                      <div className="blade-text text-[#a29bfe]">
                        Citations: {pub.citations}
                      </div>
                    )}
                  </div>
                </div>

                {/* Abstract */}
                <div className="mb-4">
                  <h4 className="blade-text text-white font-semibold mb-2">
                    Abstract:
                  </h4>
                  <p className="blade-text text-white/70 text-sm leading-relaxed">
                    {pub.abstract}
                  </p>
                </div>

                {/* Keywords and DOI */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="blade-text text-white font-semibold mb-2">
                      Keywords:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {pub.keywords.map((keyword) => (
                        <span
                          key={keyword}
                          className="blade-border bg-black/30 px-2 py-1 blade-text text-[#a29bfe] text-xs"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-end">
                    <div className="blade-text text-white/60 text-xs">
                      DOI: {pub.doi}
                    </div>
                    <div className="blade-text text-white/60 text-xs mt-1">
                      PUB-{String(pub.id).padStart(2, "0")}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-16 text-center"
        >
          <h3 className="blade-title text-2xl text-white mb-8">
            RECENT ACHIEVEMENTS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Best Paper Award", venue: "NeurIPS 2024", icon: "🏆" },
              { title: "Outstanding Reviewer", venue: "ICML 2024", icon: "⭐" },
              { title: "Travel Grant", venue: "EMNLP 2024", icon: "✈️" },
            ].map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 2.2 + index * 0.1 }}
                className="blade-border bg-gradient-to-br from-[#1a2332] to-[#0a0e1a] p-6"
              >
                <div className="text-2xl mb-3">{achievement.icon}</div>
                <div className="blade-text text-white font-medium mb-2">
                  {achievement.title}
                </div>
                <div className="blade-text text-[#ff6b35] text-sm">
                  {achievement.venue}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-32 right-12 w-28 h-28 border border-[#a29bfe]/20 rotate-45" />
      <div className="absolute bottom-32 left-12 w-24 h-24 border border-[#ff6b35]/20 rotate-12" />
    </section>
  );
};

export default PublicationsSection;
