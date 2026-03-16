"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Clock,
  BarChart3,
  Globe,
  Award,
  Layers,
  Star,
  Users,
  ArrowRight,
  Download,
  CheckCircle2,
  ArrowLeft,
  FileText,
} from "lucide-react";
import CurriculumAccordion from "@/components/CurriculumAccordion";
import CourseCard from "@/components/CourseCard";
import { VideoPlayer } from "@/components/ui/video-thumbnail-player";
import SectionWrapper, { SectionHeader } from "@/components/SectionWrapper";
import { Course } from "@/data/courses";

interface Props {
  course: Course;
  relatedCourses: Course[];
}

export default function CourseDetailClient({ course, relatedCourses }: Props) {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-white">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 bg-[#FDFCFB]" />
        <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-primary/5 via-primary/[0.02] to-transparent" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-yellow-500/5 rounded-full blur-[100px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-text-muted hover:text-primary text-sm mb-10 transition-all hover:-translate-x-1 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:scale-110" />
            Back to All Courses
          </Link>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Left Content (3 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-3"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm border border-primary/20 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                {course.category}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-text-dark font-[var(--font-heading)] mb-6 leading-[1.1] tracking-tight">
                {course.title}
              </h1>
              <p className="text-text-muted text-lg lg:text-xl mb-8 leading-relaxed max-w-2xl">
                {course.subtitle}
              </p>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-6 mb-10">
                <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-3 py-2 rounded-xl border border-card-border/50 shadow-sm">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-text-dark font-bold">{course.rating}</span>
                  <span className="text-text-muted text-sm">
                    ({course.students} students)
                  </span>
                </div>
                <div className="flex items-center gap-2 text-text-muted font-medium text-sm">
                  <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  {course.duration}
                </div>
                <div className="flex items-center gap-2 text-text-muted font-medium text-sm">
                  <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-primary" />
                  </div>
                  {course.level}
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-4 mb-10">
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 bg-primary/20 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {course.instructor.charAt(0)}
                  </div>
                </div>
                <div>
                  <p className="text-text-dark text-base font-bold">
                    {course.instructor}
                  </p>
                  <p className="text-text-muted text-xs uppercase tracking-widest font-bold">Industry Expert</p>
                </div>
              </div>

              {/* Video Preview */}
              <VideoPlayer
                thumbnailUrl="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop"
                videoUrl={`https://www.youtube.com/embed/${course.youtubeId}?autoplay=1`}
                title={course.title}
                description="Watch the course preview"
              />
            </motion.div>

            {/* Sticky Sidebar (2 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 lg:sticky lg:top-24"
            >
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 relative overflow-hidden group">
                {/* Decorative Background for Sidebar */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                
                {/* Price */}
                <div className="relative text-center mb-8 pb-8 border-b border-card-border/50">
                  <p className="text-4xl font-black text-text-dark font-[var(--font-heading)]">
                    {course.price}
                  </p>
                  <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-700 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mt-2">
                    Lifetime Access
                  </div>
                </div>

                {/* Enroll Link */}
                <Link 
                  href={`/courses/${course.slug}/enroll`}
                  className="relative w-full flex items-center justify-center group overflow-hidden bg-primary text-white py-4 rounded-2xl font-bold text-lg transition-all hover:shadow-xl hover:shadow-primary/25 mb-4 active:scale-95"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  Enroll Now
                </Link>
                <button className="w-full bg-light-bg hover:bg-light-bg-alt text-text-dark py-3 rounded-xl font-bold text-sm border border-card-border transition-all hover:border-primary/30 mb-8">
                  Download Syllabus
                </button>

                {/* Details */}
                <div className="space-y-4">
                  {[
                    { icon: Clock, label: "Duration", value: course.duration },
                    { icon: BarChart3, label: "Level", value: course.level },
                    { icon: Globe, label: "Language", value: course.language },
                    {
                      icon: Award,
                      label: "Certificate",
                      value: course.certificate ? "Yes" : "No",
                    },
                    {
                      icon: Layers,
                      label: "Projects",
                      value: `${course.projects} projects`,
                    },
                    {
                      icon: Users,
                      label: "Enrolled",
                      value: `${course.students}+ students`,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-2"
                    >
                      <div className="flex items-center gap-2 text-text-muted text-sm">
                        <item.icon className="w-4 h-4" />
                        {item.label}
                      </div>
                      <span className="text-text-dark text-sm font-medium">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Downloads */}
                <div className="mt-6 pt-6 border-t border-card-border">
                  <h4 className="text-text-dark font-semibold text-sm mb-3">
                    Downloads
                  </h4>
                  <div className="space-y-2">
                    {course.downloads.map((dl) => (
                      <button
                        key={dl.name}
                        className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-light-bg text-left transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-text-dark text-sm font-medium truncate">
                            {dl.name}
                          </p>
                          <p className="text-text-muted text-xs">{dl.type}</p>
                        </div>
                        <Download className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── OVERVIEW ─── */}
      <SectionWrapper variant="light">
        <div className="max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-text-dark font-[var(--font-heading)] mb-6">
            Course Overview
          </h2>
          <p className="text-text-muted leading-relaxed text-base mb-10">
            {course.description}
          </p>

          {/* Who is this for */}
          <div className="mb-10">
            <h3 className="text-xl font-bold text-text-dark font-[var(--font-heading)] mb-4">
              Who Is This Course For?
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {course.whoIsFor.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-text-muted text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div className="mb-10">
            <h3 className="text-xl font-bold text-text-dark font-[var(--font-heading)] mb-4">
              Requirements
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {course.requirements.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                  <span className="text-text-muted text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Outcomes */}
          <div>
            <h3 className="text-xl font-bold text-text-dark font-[var(--font-heading)] mb-4">
              What You&apos;ll Learn
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {course.outcomes.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-text-muted text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ─── CURRICULUM ─── */}
      <SectionWrapper variant="light" className="bg-light-bg-alt">
        <div className="max-w-4xl">
          <SectionHeader
            badge="Curriculum"
            title="What You'll Study"
            description={`${course.modules.length} modules with ${course.modules.reduce((a, m) => a + m.lessons.length, 0)} lessons covering everything you need.`}
            light
          />
          <CurriculumAccordion modules={course.modules} />
        </div>
      </SectionWrapper>

      {/* ─── INSTRUCTOR ─── */}
      <SectionWrapper variant="light">
        <div className="max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold text-text-dark font-[var(--font-heading)] mb-8">
            Your Instructor
          </h2>
          <div className="flex items-start gap-6 bg-white rounded-2xl border border-card-border p-6 shadow-sm">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
              {course.instructor.charAt(0)}
            </div>
            <div>
              <Link
                href={`/mentors/${course.instructorSlug}`}
                className="text-xl font-bold text-text-dark hover:text-primary transition-colors font-[var(--font-heading)]"
              >
                {course.instructor}
              </Link>
              <p className="text-text-muted text-sm mt-1 mb-3">
                {course.instructorBio}
              </p>
              <Link
                href={`/mentors/${course.instructorSlug}`}
                className="inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline"
              >
                View Full Profile <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ─── RELATED COURSES ─── */}
      <SectionWrapper variant="light" className="bg-light-bg-alt">
        <SectionHeader
          badge="Keep Learning"
          title="Related Courses"
          description="Expand your skills with these recommended courses."
          light
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedCourses.map((c, i) => (
            <CourseCard key={c.slug} course={c} index={i} />
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
