"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Users,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import SectionWrapper, { SectionHeader } from "@/components/SectionWrapper";
import CourseCard from "@/components/CourseCard";
import { HeroScrollDemo } from "@/components/HeroScrollDemo";
import { Hero } from "@/components/ui/animated-hero";
import LatestCourseSection from "@/components/LatestCourse";

/* ─── ABOUT PREVIEW ─── */
function AboutPreview() {
  const highlights = [
    {
      icon: Code2,
      title: "Project-Based Learning",
      description:
        "Build real-world projects in every course with hands-on assignments.",
    },
    {
      icon: Users,
      title: "Industry Mentors",
      description:
        "Learn from experienced professionals at top tech companies.",
    },
    {
      icon: Briefcase,
      title: "Career Guidance",
      description: "Personalized coaching, resume reviews, and interview prep.",
    },
    {
      icon: GraduationCap,
      title: "Internship Support",
      description:
        "Get placed at 50+ partner companies for real-world experience.",
    },
  ];

  return (
    <SectionWrapper variant="light">
      <div className="text-center mb-12 lg:mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 bg-primary/10 text-primary">
          About Us
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[var(--font-heading)] mb-4 text-text-dark">
          Building Nepal&apos;s Next Generation of Tech Professionals
        </h2>
        <p className="max-w-2xl mx-auto text-base lg:text-lg font-medium text-text-dark mb-3">
          Rato Guras Technology Academy provides practical, mentor-guided tech
          education that prepares students for real industry opportunities.
        </p>
        <p className="max-w-xl mx-auto text-base lg:text-lg text-text-muted">
          Our goal is simple: help you build skills that companies actually hire
          for.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {highlights.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl border border-card-border p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <feature.icon className="w-7 h-7 text-primary" />
            </div>
            <h4 className="text-text-dark font-semibold mb-2">
              {feature.title}
            </h4>
            <p className="text-text-muted text-sm leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold transition-colors"
        >
          Learn More About Us <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </SectionWrapper>
  );
}

/* ─── COURSES PREVIEW ─── */
function CoursesPreview() {
  const [previewCourses, setPreviewCourses] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((data) => setPreviewCourses(data.slice(0, 3)))
      .catch(console.error);
  }, []);

  return (
    <SectionWrapper variant="light" className="bg-light-bg-alt">
      <div className="text-center mb-12 lg:mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 bg-primary/10 text-primary">
          Our Courses
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[var(--font-heading)] mb-4 text-text-dark">
          Industry-Driven Curriculum
        </h2>
        <p className="max-w-2xl mx-auto text-base lg:text-lg text-text-muted">
          Our courses are carefully structured to take you from beginner to
          job-ready professional through guided learning and real project
          experience.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {previewCourses.map((course, index) => (
          <CourseCard key={course.slug} course={course} index={index} />
        ))}
      </div>
      <div className="text-center mt-10">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
        >
          View All Courses <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </SectionWrapper>
  );
}

/* ─── CTA ─── */
function CTASection() {
  return (
    <section className="relative py-24 lg:py-32 bg-dark-section overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-primary/20 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            Start Today
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-text-dark font-[var(--font-heading)] mb-6">
            Start Your <span className="gradient-text">Tech Journey</span> Today
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto mb-10">
            Join 1,200+ students who have transformed their careers at Rato
            Guras Technology Academy. Your future in tech starts with a single
            step.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
            >
              Enroll Now <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 bg-text-dark/5 hover:bg-text-dark/10 border border-card-border text-text-dark px-10 py-4 rounded-xl font-semibold text-lg transition-all hover:-translate-y-0.5"
            >
              Browse Courses
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── PAGE ─── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <LatestCourseSection />
      <HeroScrollDemo />
      <AboutPreview />
      <CoursesPreview />
      <CTASection />
    </>
  );
}
