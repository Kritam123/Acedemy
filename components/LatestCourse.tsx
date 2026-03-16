"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, BarChart3, Star, CheckCircle } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

export default function LatestCourseSection() {
  const [course, setCourse] = useState<any>(null);

  useEffect(() => {
    fetch("/api/courses")
      .then(r => r.json())
      .then(data => setCourse(data[0] || null))
      .catch(console.error);
  }, []);

  if (!course) return null;

  return (
    <SectionWrapper variant="light" className="bg-white border-b border-card-border" id="latest-course">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 bg-red-500/10 text-red-600 border border-red-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            Latest Course
          </span>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[var(--font-heading)] mb-6 text-text-dark leading-[1.15]">
            <span className="gradient-text">{course.title}</span> Bootcamp
          </h2>
          <p className="text-lg text-text-muted mb-8 leading-relaxed">
            {course.description}
          </p>

          <div className="grid grid-cols-2 gap-6 mb-8 p-6 bg-light-bg rounded-2xl border border-card-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner"><Clock className="w-6 h-6" /></div>
              <div className="flex flex-col">
                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Duration</span>
                <span className="font-bold text-text-dark text-lg">{course.duration}</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-600 shadow-inner"><BarChart3 className="w-6 h-6" /></div>
              <div className="flex flex-col">
                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider">Level</span>
                <span className="font-bold text-text-dark text-lg">{course.level}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3.5 mb-10">
            {(course.outcomes || []).slice(0, 3).map((outcome: string, idx: number) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                <span className="text-text-dark font-medium">{outcome}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href={`/contact?course=${course.slug}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 w-full sm:w-auto">
              Apply Now <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href={`/courses/${course.slug}`} className="inline-flex items-center justify-center gap-2 bg-white border-2 border-card-border hover:border-primary/30 text-text-dark hover:text-primary px-8 py-4 rounded-xl font-bold text-lg transition-all hover:-translate-y-1 w-full sm:w-auto">
              View Curriculum
            </Link>
          </div>
        </motion.div>

        {/* Image / Graphic Content */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95, y: 30 }}
           whileInView={{ opacity: 1, scale: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="relative mt-8 lg:mt-0"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-transparent rounded-[2.5rem] blur-2xl opacity-50 -z-10" />
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-dark-section border border-card-border/50 aspect-[4/5] sm:aspect-video lg:aspect-[4/5] flex flex-col group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
            <div className="h-2/5 relative bg-gradient-to-br from-dark-section via-dark-section-lighter to-primary/20 overflow-hidden flex-shrink-0">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(206,34,34,0.15),transparent)] opacity-60 mix-blend-screen" />
               <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:scale-110 transition-transform duration-700">
                 <span className="text-[12rem] font-black text-white uppercase font-[var(--font-heading)] leading-none blur-[2px]">{course.title.charAt(0)}</span>
               </div>
               <div className="absolute top-6 right-6 z-10">
                  <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs uppercase tracking-wider font-bold px-4 py-1.5 rounded-full shadow-lg">{course.category}</span>
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-dark-section via-dark-section/50 to-transparent z-0" />
            </div>
            <div className="p-8 sm:p-10 flex flex-col flex-1 relative z-10 justify-between">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4 font-[var(--font-heading)] leading-tight group-hover:text-primary-100 transition-colors">{course.title}</h3>
                <p className="text-white/70 text-base mb-8 line-clamp-3 leading-relaxed">{course.shortDescription}</p>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-6 mt-auto">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12">
                     <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-75" />
                     <div className="absolute inset-0.5 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-lg font-bold shadow-inner">{course.instructor.charAt(0)}</div>
                  </div>
                  <div>
                    <div className="text-base font-bold text-white mb-0.5">{course.instructor}</div>
                    <div className="text-xs text-white/50 uppercase tracking-wider font-bold">Lead Instructor</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-yellow-500/10 px-4 py-2 rounded-xl border border-yellow-500/20 backdrop-blur-sm">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-base font-black text-white">{course.rating}</span>
                </div>
              </div>
            </div>
            <div className="absolute bottom-1/2 right-6 translate-y-1/2 bg-white text-text-dark px-6 py-4 rounded-2xl shadow-xl z-20 transform rotate-[-2deg] group-hover:rotate-0 transition-all group-hover:scale-105 border border-card-border hidden sm:block">
               <div className="text-[10px] text-text-muted font-bold uppercase tracking-widest mb-1 text-center">Course Fee</div>
               <div className="text-2xl font-black font-[var(--font-heading)]">{course.price}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
