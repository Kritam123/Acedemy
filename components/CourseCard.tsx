"use client";

import { motion} from "framer-motion";
import Link from "next/link";
import { Clock, BarChart3, User } from "lucide-react";
import { Course } from "@/data/courses";

interface CourseCardProps {
  course: Course;
  index?: number;
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const levelColors = {
    Beginner: "bg-green-500/10 text-green-800 border-green-500/20",
    Intermediate: "bg-yellow-500/10 text-yellow-800 border-yellow-500/20",
    Advanced: "bg-red-500/10 text-red-800 border-red-500/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/courses/${course.slug}`} className="group block h-full">
        <div className="relative bg-white rounded-3xl border border-card-border overflow-hidden h-full shadow-sm hover:shadow-2xl transition-all duration-500 ease-out">
          {/* Decorative Border Glow */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/10 rounded-3xl transition-colors duration-500" />
          
          {/* Thumbnail placeholder */}
          <div className="relative h-52 bg-gradient-to-br from-dark-section via-dark-section-lighter to-primary/20 overflow-hidden">
            <motion.div 
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(206,34,34,0.15),transparent)] opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/10 text-8xl font-black font-[var(--font-heading)] select-none">
                  {course.title.charAt(0)}
                </span>
              </div>
            </motion.div>

            {/* Glassmorphism Badges */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
              <span
                className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold backdrop-blur-md border border-white/20 text-white bg-white/10"
              >
                {course.level}
              </span>
            </div>

            <div className="absolute bottom-4 left-4">
              <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full shadow-lg">
                {course.category}
              </span>
            </div>
            
            {/* Visual Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-section/80 via-transparent to-transparent opacity-60" />
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-1 relative bg-white">
            <h3 className="text-xl font-bold text-text-dark group-hover:text-primary transition-colors mb-3 font-[var(--font-heading)] leading-snug">
              {course.title}
            </h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6 line-clamp-2">
              {course.shortDescription}
            </p>

            {/* Meta Grid */}
            <div className="grid grid-cols-3 gap-2 py-4 border-y border-card-border/50 mb-6 group-hover:border-primary/20 transition-colors">
              <div className="flex flex-col items-center justify-center gap-1 border-r border-card-border/50">
                <Clock className="w-3.5 h-3.5 text-primary/60" />
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-tight">{course.duration}</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1 border-r border-card-border/50">
                <BarChart3 className="w-3.5 h-3.5 text-primary/60" />
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-tight">{course.level}</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <User className="w-3.5 h-3.5 text-primary/60" />
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-tight">{course.students}+</span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-2">
                <div className="relative w-9 h-9">
                  <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0.5 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-xs font-bold shadow-inner">
                    {course.instructor.charAt(0)}
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-text-dark font-bold leading-tight">
                    {course.instructor}
                  </span>
                  <span className="text-[10px] text-text-muted font-medium">Instructor</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-yellow-500/5 px-2 py-1 rounded-lg border border-yellow-500/10">
                <span className="text-yellow-500 text-xs">★</span>
                <span className="text-xs font-black text-text-dark">
                  {course.rating}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
