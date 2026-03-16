"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  variant?: "light" | "dark" | "dark-accent";
  className?: string;
  id?: string;
}

export default function SectionWrapper({
  children,
  variant = "light",
  className = "",
  id,
}: SectionWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const bgClasses = {
    light: "bg-light-bg text-text-dark",
    dark: "bg-dark-section text-text-dark",
    "dark-accent":
      "bg-gradient-to-br from-dark-section via-dark-section to-primary/10 text-text-dark",
  };

  return (
    <section
      id={id}
      ref={ref}
      className={`py-20 lg:py-28 ${bgClasses[variant]} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {children}
      </motion.div>
    </section>
  );
}

/* Section Header subcomponent */
export function SectionHeader({
  badge,
  title,
  description,
  light = false,
}: {
  badge?: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="text-center mb-12 lg:mb-16">
      {badge && (
        <span
          className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 bg-primary/10 text-primary"
        >
          {badge}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[var(--font-heading)] mb-4 text-text-dark"
      >
        {title}
      </h2>
      {description && (
        <p
          className="max-w-2xl mx-auto text-base lg:text-lg text-text-muted"
        >
          {description}
        </p>
      )}
    </div>
  );
}
