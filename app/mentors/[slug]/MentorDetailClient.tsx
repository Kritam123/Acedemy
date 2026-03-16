"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Briefcase,
  Calendar,
} from "lucide-react";
import { VideoPlayer } from "@/components/ui/video-thumbnail-player";
import { Timeline } from "@/components/ui/timeline";
import CourseCard from "@/components/CourseCard";
import SectionWrapper, { SectionHeader } from "@/components/SectionWrapper";
import { Mentor } from "@/data/mentors";
import { useEffect, useState } from "react";

interface Props {
  mentor: Mentor;
}

export default function MentorDetailClient({ mentor }: Props) {
  const [mentorCourses, setMentorCourses] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/courses")
      .then(r => r.json())
      .then(data => {
        const filtered = data.filter((c: any) => mentor.courseSlugs.includes(c.slug));
        setMentorCourses(filtered);
      })
      .catch(console.error);
  }, [mentor.courseSlugs]);

  const timelineData = mentor.experience.map((exp) => ({
    title: exp.years,
    content: (
      <div className="group bg-white rounded-3xl border border-card-border p-8 shadow-sm hover:shadow-xl transition-all duration-500 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
        
        <div className="relative">
          <h4 className="text-text-dark font-black text-xl mb-1 font-[var(--font-heading)] group-hover:text-primary transition-colors">
            {exp.position}
          </h4>
          <p className="text-primary text-sm font-bold mb-4 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-primary/30" />
            {exp.company}
          </p>
          <p className="text-text-muted text-sm leading-relaxed">
            {exp.description}
          </p>
        </div>
      </div>
    ),
  }));

  return (
    <>
      {/* ─── PROFILE HEADER ─── */}
      <section className="relative overflow-hidden bg-white pt-24 pb-12 lg:pt-32">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 bg-[#FDFCFB]" />
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/5 via-primary/[0.02] to-transparent" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-yellow-500/5 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Back link */}
          <Link
            href="/mentors"
            className="inline-flex items-center gap-2 text-text-muted hover:text-primary text-sm mb-10 transition-all hover:-translate-x-1 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:scale-110" />
            Back to All Mentors
          </Link>

          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Profile Picture */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-36 h-36 rounded-3xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-6xl font-black shadow-2xl shadow-primary/30 border-4 border-white flex-shrink-0 z-10"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent)]" />
              {mentor.name.charAt(0)}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex-1"
            >
              <h1 className="text-4xl lg:text-5xl font-black text-text-dark font-[var(--font-heading)] mb-2 tracking-tight">
                {mentor.name}
              </h1>
              <p className="text-primary text-xl font-bold mb-3">{mentor.title}</p>
              <p className="text-text-muted text-base font-medium leading-relaxed max-w-2xl italic">
                &ldquo;{mentor.role}&rdquo;
              </p>

              {/* Social */}
              <div className="flex gap-3">
                {[
                  { label: "LI", href: mentor.linkedin },
                  { label: "GH", href: mentor.github },
                  { label: "TW", href: mentor.twitter },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-2xl bg-white/50 backdrop-blur-md hover:bg-primary/10 hover:text-primary border border-card-border/50 flex items-center justify-center text-xs font-black text-text-muted transition-all shadow-sm hover:shadow-md hover:scale-105"
                  >
                    {social.label}
                  </a>
                ))}
                <button className="ml-2 bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-2xl text-sm font-black tracking-widest uppercase transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:scale-95">
                  Contact
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <SectionWrapper variant="light">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-text-dark font-[var(--font-heading)] mb-4">
              About {mentor.name}
            </h2>
            <p className="text-text-muted leading-relaxed mb-8">{mentor.bio}</p>

            <h3 className="text-xl font-bold text-text-dark font-[var(--font-heading)] mb-3">
              Teaching Philosophy
            </h3>
            <p className="text-text-muted leading-relaxed mb-8">
              {mentor.philosophy}
            </p>

            <h3 className="text-xl font-bold text-text-dark font-[var(--font-heading)] mb-4">
              Achievements
            </h3>
            <div className="space-y-3">
              {mentor.achievements.map((a) => (
                <div key={a} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Star className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-text-muted text-sm">{a}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Sidebar */}
          <div>
            <h3 className="text-xl font-bold text-text-dark font-[var(--font-heading)] mb-4">
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {mentor.skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-light-bg text-text-dark text-sm px-4 py-2 rounded-xl border border-card-border hover:border-primary/30 hover:bg-primary/5 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ─── EXPERIENCE TIMELINE ─── */}
      <Timeline 
        data={timelineData} 
        title={<span className="text-3xl lg:text-4xl font-bold text-text-dark font-[var(--font-heading)]">Experience Timeline</span>}
      />

      {/* ─── COURSES TAUGHT ─── */}
      {mentorCourses.length > 0 && (
        <SectionWrapper variant="light">
          <SectionHeader
            badge="Courses"
            title={`Courses by ${mentor.name}`}
            description="Explore the courses taught by this mentor."
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentorCourses.map((c, i) => (
              <CourseCard key={c.slug} course={c} index={i} />
            ))}
          </div>
        </SectionWrapper>
      )}

      {/* ─── VIDEO ─── */}
      <SectionWrapper variant="dark">
        <SectionHeader
          badge="Watch"
          title={`Hear From ${mentor.name}`}
          description="Watch a teaching demo and interview with this mentor."
        />
        <div className="max-w-4xl mx-auto">
          <VideoPlayer
            thumbnailUrl="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop"
            videoUrl={`https://www.youtube.com/embed/${mentor.youtubeId}?autoplay=1`}
            title={`${mentor.name} Teaching Demo`}
            description="Watch a teaching demo and interview"
          />
        </div>
      </SectionWrapper>

      {/* ─── TESTIMONIALS ─── */}
      {mentor.testimonials.length > 0 && (
        <SectionWrapper variant="light" className="bg-light-bg-alt">
          <SectionHeader
            badge="Student Reviews"
            title={`What Students Say About ${mentor.name}`}
            description="Feedback from students who learned from this mentor."
            light
          />
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {mentor.testimonials.map((t, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-card-border p-6 shadow-sm"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < t.rating
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-text-muted text-sm leading-relaxed mb-4">
                  &ldquo;{t.review}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-card-border">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-sm font-bold">
                    {t.studentName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-text-dark text-sm font-semibold">
                      {t.studentName}
                    </p>
                    <p className="text-text-muted text-xs">{t.course}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>
      )}

      {/* ─── CTA ─── */}
      <section className="py-20 bg-dark-section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white font-[var(--font-heading)] mb-4">
            Ready to Learn From {mentor.name}?
          </h2>
          <p className="text-text-light/60 mb-8">
            Enroll in one of their courses and start your tech journey today.
          </p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-2xl font-black text-lg tracking-widest uppercase transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 active:scale-95"
          >
            Browse Courses <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
