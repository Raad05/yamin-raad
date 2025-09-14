"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Navigation from "@/components/Navigation";
import IntroSection from "@/components/IntroSection";
import MyStorySection from "@/components/MyStorySection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import WorkExperienceSection from "@/components/WorkExperienceSection";
import ResearchExperienceSection from "@/components/ResearchExperienceSection";
import VolunteerExperienceSection from "@/components/VolunteerExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import PublicationsSection from "@/components/PublicationsSection";
import AchievementsSection from "@/components/AchievementsSection";
import LoadingScreen from "@/components/LoadingScreen";
import BackToTopButton from "@/components/BackToTopButton";
import ScrollProgress from "@/components/ScrollProgress";
import { AnimatedSection } from "@/components/AnimatedSection";

export default function Home() {
  const [currentSection, setCurrentSection] = useState("intro");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Scroll spy functionality
  useEffect(() => {
    if (isLoading) return;

    const handleScroll = () => {
      const sections = [
        "intro",
        "story",
        "education",
        "skills",
        "work",
        "research",
        "volunteer",
        "projects",
        "publications",
        "achievements",
      ];

      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setCurrentSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading]);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <main className="blade-cyber-grid relative">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Fixed background ambient elements */}
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-[#0a0e1a]/50 to-[#0a0e1a] pointer-events-none z-0" />

      {/* Fixed floating particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#00d4ff] rounded-full blade-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <Navigation
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
      />

      {/* All sections in continuous scroll */}
      <div className="relative z-10">
        <section id="intro">
          <IntroSection />
        </section>

        <section id="story">
          <MyStorySection />
        </section>

        <section id="education">
          <EducationSection />
        </section>

        <section id="skills">
          <SkillsSection />
        </section>

        <AnimatedSection id="work">
          <WorkExperienceSection />
        </AnimatedSection>

        <AnimatedSection id="research">
          <ResearchExperienceSection />
        </AnimatedSection>

        <AnimatedSection id="volunteer">
          <VolunteerExperienceSection />
        </AnimatedSection>

        <AnimatedSection id="projects">
          <ProjectsSection />
        </AnimatedSection>

        <AnimatedSection id="publications">
          <PublicationsSection />
        </AnimatedSection>

        <AnimatedSection id="achievements">
          <AchievementsSection />
        </AnimatedSection>
      </div>

      {/* Back to Top Button */}
      <BackToTopButton />
    </main>
  );
}
