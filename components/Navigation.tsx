"use client";

import { motion } from "motion/react";

interface NavigationProps {
  currentSection: string;
  setCurrentSection?: (section: string) => void;
}

const Navigation = ({ currentSection }: NavigationProps) => {
  const navItems = [
    { id: "intro", label: "INTRO" },
    { id: "story", label: "MY STORY" },
    { id: "education", label: "EDUCATION" },
    { id: "skills", label: "SKILLS" },
    { id: "work", label: "WORK" },
    { id: "research", label: "RESEARCH" },
    { id: "volunteer", label: "VOLUNTEER" },
    { id: "projects", label: "PROJECTS" },
    { id: "publications", label: "PUBLICATIONS" },
    { id: "achievements", label: "ACHIEVEMENTS" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="blade-title text-xl text-[#ff6b35] blade-flicker"
        >
          PORTFOLIO 2049
        </motion.div>

        {/* Navigation Menu */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex space-x-8"
        >
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => {
                const element = document.getElementById(item.id);
                if (element) {
                  element.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
              className={`blade-text text-sm tracking-wider transition-all duration-300 relative ${
                currentSection === item.id
                  ? "text-[#00d4ff] blade-glow"
                  : "text-white/70 hover:text-white"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
              {currentSection === item.id && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[#00d4ff] blade-glow"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Mobile Navigation Menu */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden flex space-x-4"
        >
          {navItems.slice(0, 3).map((item) => (
            <motion.button
              key={item.id}
              onClick={() => {
                const element = document.getElementById(item.id);
                if (element) {
                  element.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }
              }}
              className={`blade-text text-xs tracking-wider transition-all duration-300 relative ${
                currentSection === item.id
                  ? "text-[#00d4ff] blade-glow"
                  : "text-white/70 hover:text-white"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
              {currentSection === item.id && (
                <motion.div
                  layoutId="activeSectionMobile"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#00d4ff] blade-glow"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Side decorative elements */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-4"
        >
          <div className="w-8 h-0.5 bg-[#ff6b35] blade-glow-orange" />
          <div className="w-2 h-2 bg-[#00d4ff] rounded-full blade-pulse" />
        </motion.div>
      </div>
    </nav>
  );
};

export default Navigation;
