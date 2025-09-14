"use client";

import { motion } from "motion/react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  threshold?: number;
  id?: string;
}

export const AnimatedSection = ({
  children,
  className = "",
  threshold = 0.2,
  id,
}: AnimatedSectionProps) => {
  const { ref, isInView } = useScrollAnimation({ threshold });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.section>
  );
};
