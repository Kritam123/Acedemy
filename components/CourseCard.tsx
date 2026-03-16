"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, BarChart3, User } from "lucide-react";
import { Course } from "@/data/courses";

interface CourseCardProps {
  course: Course;
  index?: number;
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/courses/${course.slug}`} className="group block h-full">
        <div className="relative bg-white rounded-3xl overflow-hidden h-full shadow-md hover:shadow-[0_8px_40px_rgba(206,34,34,0.25)] border border-gray-100 transition-all duration-500 ease-out">

          {/* Red bottom border accent on hover */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#CE2222] to-[#8B0000] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10 rounded-b-3xl" />

          {/* Thumbnail — deep red to black gradient */}
          <div className="relative h-52 bg-gradient-to-br from-[#8B0000] via-[#CE2222] to-black overflow-hidden">
            <motion.div
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              {/* Radial highlight */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)]" />
              {/* Large letter watermark */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/10 text-9xl font-black select-none">
                  {course.title.charAt(0)}
                </span>
              </div>
            </motion.div>

            {/* Level badge — top right */}
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold bg-white text-[#CE2222] shadow-md">
                {course.level}
              </span>
            </div>

            {/* Category badge — bottom left */}
            <div className="absolute bottom-4 left-4">
              <span className="bg-black/50 backdrop-blur-md border border-white/20 text-white text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full">
                {course.category}
              </span>
            </div>

            {/* Gradient overlay at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>

          {/* Card Body */}
          <div className="p-6 flex flex-col flex-1 bg-white">
            <h3 className="text-xl font-bold text-black group-hover:text-[#CE2222] transition-colors mb-2 leading-snug">
              {course.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-2">
              {course.shortDescription}
            </p>

            {/* Meta Grid */}
            <div className="grid grid-cols-3 gap-2 py-4 border-y border-gray-100 mb-5 group-hover:border-[#CE2222]/20 transition-colors">
              <div className="flex flex-col items-center justify-center gap-1 border-r border-gray-100">
                <Clock className="w-3.5 h-3.5 text-[#CE2222]" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">{course.duration}</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1 border-r border-gray-100">
                <BarChart3 className="w-3.5 h-3.5 text-[#CE2222]" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">{course.level}</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <User className="w-3.5 h-3.5 text-[#CE2222]" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">{course.students}+</span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-2">
                {/* Instructor Avatar */}
                <div className="relative w-9 h-9">
                  <div className="absolute inset-0 bg-[#CE2222]/20 rounded-full group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0.5 rounded-full bg-gradient-to-br from-[#CE2222] to-[#8B0000] flex items-center justify-center text-white text-xs font-bold shadow">
                    {course.instructor.charAt(0)}
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-black font-bold leading-tight">{course.instructor}</span>
                  <span className="text-[10px] text-gray-400 font-medium">Instructor</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-200">
                <span className="text-yellow-500 text-xs">★</span>
                <span className="text-xs font-black text-black">{course.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
