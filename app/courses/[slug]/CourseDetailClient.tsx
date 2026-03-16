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
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Target,
  BookOpen,
  ShieldCheck,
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

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: "easeOut" as const },
  }),
};

export default function CourseDetailClient({ course, relatedCourses }: Props) {
  const isAdvancedUiUx = course.slug === "advanced-uiux-patterns";

  const overviewTitle = isAdvancedUiUx
    ? "What You'll Get From This Training"
    : "Course Overview";

  const overviewParagraphs = isAdvancedUiUx
    ? [
        "This course is designed to help beginners start their journey in UI/UX design with practical experience and industry-relevant skills.",
        "Instead of only learning theory, you will work on real design exercises, real projects, and real workflows used by professional designers.",
        "By the end of the training, you will have a strong portfolio and the confidence to start working as a UI/UX designer.",
      ]
    : [course.description];

  const whatYouGet = isAdvancedUiUx
    ? [
        "Practical project-based classes",
        "Daily design practice exercises",
        "UI/UX portfolio creation guidance",
        "LinkedIn & portfolio optimization strategy",
        "Resume building session",
        "Mock interview preparation",
        "Lifetime access to recorded sessions",
        "Opportunity for paid internship in our company",
      ]
    : [];

  const whoIsThisForIntro = isAdvancedUiUx ? "This course is perfect for:" : "";
  const whoIsThisForOutro = isAdvancedUiUx
    ? "No prior design experience is required."
    : "";

  const requirementsIntro = isAdvancedUiUx ? "You only need:" : "";
  const requirementsOutro = isAdvancedUiUx
    ? "That's it. We will guide you from beginner to confident designer."
    : "";

  const curriculumTitle = "What You'll Study";
  const curriculumDescription = isAdvancedUiUx
    ? "Step-by-step modules designed to take you from complete beginner to portfolio-ready designer. Each module includes practical exercises and real design projects."
    : `${course.modules.length} modules with ${course.modules.reduce((a, m) => a + m.lessons.length, 0)} lessons covering everything you need.`;

  const instructorSectionTitle = isAdvancedUiUx
    ? "Learn From an Industry Mentor"
    : "Your Instructor";
  const instructorExtra = isAdvancedUiUx
    ? "You will learn not only theory but also practical insights used by professional designers."
    : "";

  const relatedTitle = isAdvancedUiUx
    ? "Explore More Tech Skills"
    : "Related Courses";
  const relatedDescription = isAdvancedUiUx
    ? "Expand your opportunities by learning other in-demand skills such as Web Development, Mobile Development, Data Science, and Digital Marketing."
    : "Expand your skills with these recommended courses.";

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-[#FDFCFB]">
        {/* Subtle red top glow */}
        <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-primary/5 via-primary/[0.02] to-transparent" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />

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
              {/* Category pill */}
              <div className="inline-flex items-center gap-2 bg-[#CE2222]/20 border border-[#CE2222]/40 text-[#ff6b6b] text-[10px] sm:text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CE2222] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CE2222]"></span>
                </span>
                {course.category}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-text-dark font-[var(--font-heading)] mb-6 leading-[1.1] tracking-tight">
                {course.title}
              </h1>
              <p className="text-text-muted text-lg lg:text-xl mb-8 leading-relaxed max-w-2xl">
                {course.subtitle}
              </p>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-3 mb-10">
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-xl border border-card-border shadow-sm">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-text-dark font-bold">
                    {course.rating}
                  </span>
                  <span className="text-text-muted text-sm">
                    ({course.students} students)
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-xl border border-card-border shadow-sm">
                  <Clock className="w-4 h-4 text-[#CE2222]" />
                  <span className="text-text-muted font-medium text-sm">
                    {course.duration}
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-xl border border-card-border shadow-sm">
                  <BarChart3 className="w-4 h-4 text-[#CE2222]" />
                  <span className="text-text-muted font-medium text-sm">
                    {course.level}
                  </span>
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center gap-4 mb-10">
                <div className="relative w-12 h-12 flex-shrink-0">
                  <div className="absolute inset-0 bg-[#CE2222]/40 rounded-2xl rotate-6" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#CE2222] to-[#8B0000] rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {course.instructor.charAt(0)}
                  </div>
                </div>
                <div>
                  <p className="text-text-dark text-base font-bold">
                    {course.instructor}
                  </p>
                  <p className="text-text-muted text-xs uppercase tracking-widest font-bold">
                    Industry Expert
                  </p>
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
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/10">
                {/* Top red strip */}
                <div className="h-1.5 bg-gradient-to-r from-[#CE2222] via-[#E04040] to-[#8B0000]" />

                <div className="p-8">
                  {/* Price */}
                  <div className="text-center mb-6 pb-6 border-b border-gray-100">
                    <p className="text-5xl font-black text-black font-[var(--font-heading)]">
                      {course.price}
                    </p>
                    <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mt-3 border border-green-200">
                      <ShieldCheck className="w-3 h-3" />
                      Lifetime Access
                    </div>
                  </div>

                  {/* Enroll CTA */}
                  <Link
                    href={`/courses/${course.slug}/enroll`}
                    className="relative w-full flex items-center justify-center gap-2 overflow-hidden bg-[#CE2222] text-white py-4 rounded-2xl font-bold text-lg transition-all hover:bg-[#A51C1C] hover:shadow-xl hover:shadow-[#CE2222]/30 mb-3 active:scale-95 group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    Enroll Now
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  {/* <button className="w-full bg-gray-50 hover:bg-gray-100 text-black py-3 rounded-xl font-semibold text-sm border border-gray-200 transition-all hover:border-[#CE2222]/40 mb-8 flex items-center justify-center gap-2">
                    <ArrowRight className="w-4 h-4 text-[#CE2222]" />
                    Download Syllabus
                  </button> */}

                  {/* Details grid */}
                  <div className="space-y-3">
                    {[
                      {
                        icon: Clock,
                        label: "Duration",
                        value: course.duration,
                      },
                      { icon: BarChart3, label: "Level", value: course.level },
                      {
                        icon: Globe,
                        label: "Language",
                        value: course.language,
                      },
                      {
                        icon: Award,
                        label: "Certificate",
                        value: course.certificate ? "Yes, Included" : "No",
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
                        className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0"
                      >
                        <div className="flex items-center gap-2.5 text-gray-500 text-sm">
                          <div className="w-7 h-7 rounded-lg bg-[#CE2222]/8 flex items-center justify-center">
                            <item.icon className="w-3.5 h-3.5 text-[#CE2222]" />
                          </div>
                          {item.label}
                        </div>
                        <span className="text-black text-sm font-semibold">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── OVERVIEW ─── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            {/* Section label */}
            <div className="inline-flex items-center gap-2 bg-[#CE2222]/8 text-[#CE2222] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-[#CE2222]/15">
              <Sparkles className="w-3.5 h-3.5" />
              Overview
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-black font-[var(--font-heading)] mb-4 leading-tight">
              {overviewTitle}
            </h2>
            {/* Red underline accent */}
            <div className="w-16 h-1 bg-gradient-to-r from-[#CE2222] to-[#8B0000] rounded-full mb-8" />

            {/* Overview paragraphs */}
            <div className="space-y-4 mb-12">
              {overviewParagraphs.map((paragraph, i) => (
                <motion.p
                  key={paragraph}
                  custom={i}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="text-gray-600 leading-relaxed text-base lg:text-lg"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* What You'll Get */}
            {whatYouGet.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12 bg-gradient-to-br from-[#CE2222]/5 to-[#8B0000]/5 rounded-2xl p-8 border border-[#CE2222]/10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#CE2222] flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-black font-[var(--font-heading)]">
                    What You&apos;ll Get
                  </h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {whatYouGet.map((item, i) => (
                    <motion.div
                      key={item}
                      custom={i}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      variants={fadeUp}
                      className="flex items-start gap-3 bg-white rounded-xl p-3.5 border border-[#CE2222]/10 shadow-sm"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5 text-[#CE2222] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm font-medium">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Who Is This For */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-black font-[var(--font-heading)]">
                  Who Is This Course For?
                </h3>
              </div>
              {whoIsThisForIntro && (
                <p className="text-[#CE2222] text-sm font-semibold mb-4 pl-1">
                  {whoIsThisForIntro}
                </p>
              )}
              <div className="grid sm:grid-cols-2 gap-3">
                {course.whoIsFor.map((item, i) => (
                  <motion.div
                    key={item}
                    custom={i}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-100 bg-gray-50 hover:border-[#CE2222]/20 hover:bg-[#CE2222]/5 transition-colors"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#CE2222] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
              {whoIsThisForOutro && (
                <p className="text-gray-500 text-sm mt-5 pl-1 border-l-2 border-[#CE2222]/30 pl-4 italic">
                  {whoIsThisForOutro}
                </p>
              )}
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-black font-[var(--font-heading)]">
                  Requirements
                </h3>
              </div>
              {requirementsIntro && (
                <p className="text-gray-600 text-sm font-medium mb-4 pl-1">
                  {requirementsIntro}
                </p>
              )}
              <div className="grid sm:grid-cols-2 gap-3">
                {course.requirements.map((item, i) => (
                  <motion.div
                    key={item}
                    custom={i}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-100 bg-white hover:border-gray-200 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#CE2222] flex-shrink-0 mt-2" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
              {requirementsOutro && (
                <div className="mt-5 bg-black/5 rounded-xl p-4 border border-black/5">
                  <p className="text-gray-700 text-sm font-medium">
                    {requirementsOutro}
                  </p>
                </div>
              )}
            </motion.div>

            {/* What You'll Learn */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#CE2222] to-[#8B0000] flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-black font-[var(--font-heading)]">
                  What You&apos;ll Learn
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {course.outcomes.map((item, i) => (
                  <motion.div
                    key={item}
                    custom={i}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 hover:border-green-200 transition-colors"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm font-medium">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CURRICULUM ─── */}
      <section className="py-16 lg:py-24 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <SectionHeader
              badge="Curriculum"
              title={curriculumTitle}
              description={curriculumDescription}
              light
            />
            <CurriculumAccordion modules={course.modules} />
          </div>
        </div>
      </section>

      {/* ─── INSTRUCTOR ─── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-black text-black font-[var(--font-heading)] mb-10 text-center">
              {instructorSectionTitle}
            </h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row items-start gap-6 bg-gradient-to-br from-[#1a0000] to-black rounded-3xl p-8 shadow-2xl max-w-3xl mx-auto relative overflow-hidden"
            >
              {/* bg glow */}
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#CE2222]/20 rounded-full blur-3xl" />
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#CE2222] to-[#8B0000] flex items-center justify-center text-white text-3xl font-black flex-shrink-0 shadow-lg">
                {course.instructor.charAt(0)}
              </div>
              <div className="relative">
                <Link
                  href={`/mentors/${course.instructorSlug}`}
                  className="text-xl font-bold text-white hover:text-[#ff6b6b] transition-colors font-[var(--font-heading)]"
                >
                  {course.instructor}
                </Link>
                <p className="text-white/50 text-xs uppercase tracking-widest font-bold mt-1 mb-3">
                  Industry Expert
                </p>
                <p className="text-white/70 text-sm leading-relaxed mb-3">
                  {course.instructorBio}
                </p>
                {instructorExtra && (
                  <p className="text-white/60 text-sm mb-4 italic">
                    {instructorExtra}
                  </p>
                )}
                <Link
                  href={`/mentors/${course.instructorSlug}`}
                  className="inline-flex items-center gap-2 bg-[#CE2222] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#A51C1C] transition-colors"
                >
                  View Full Profile <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── RELATED COURSES ─── */}
      <section className="py-16 lg:py-24 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Keep Learning"
            title={relatedTitle}
            description={relatedDescription}
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedCourses.map((c, i) => (
              <CourseCard key={c.slug} course={c} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
