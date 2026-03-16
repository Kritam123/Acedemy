"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Linkedin } from "lucide-react";
import { Mentor } from "@/data/mentors";

interface MentorCardProps {
  mentor: Mentor;
  index?: number;
}

export default function MentorCard({ mentor, index = 0 }: MentorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/mentors/${mentor.slug}`} className="group block h-full">
        <div className="relative bg-white rounded-3xl overflow-hidden h-full shadow-md hover:shadow-[0_8px_40px_rgba(206,34,34,0.25)] border border-gray-100 transition-all duration-500 ease-out">

          {/* Red bottom border accent on hover */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#CE2222] to-[#8B0000] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10 rounded-b-3xl" />

          {/* Photo Section — red-to-black gradient */}
          <div className="relative h-64 bg-gradient-to-br from-[#8B0000] via-[#CE2222] to-black overflow-hidden">
            <motion.div
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 flex items-center justify-center p-8"
            >
              {/* Radial highlight */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)]" />
              {/* Avatar */}
              <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-2xl border-4 border-white/20 ring-4 ring-white/10">
                <Image
                  src="/images/113411054.jpg"
                  alt="Mentor profile"
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
            </motion.div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Name & title overlay */}
            <div className="absolute bottom-5 left-6 right-6">
              <h3 className="text-white text-xl font-bold font-[var(--font-heading)] leading-tight mb-1 group-hover:text-white transition-colors">
                {mentor.name}
              </h3>
              <span className="inline-block bg-white text-[#CE2222] text-[10px] uppercase tracking-wider font-bold px-3 py-0.5 rounded-full shadow-md">
                {mentor.title}
              </span>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-6 flex flex-col flex-1 bg-white">
            {/* Role / tagline */}
            <p className="text-black text-sm leading-relaxed mb-4 font-semibold italic border-l-2 border-[#CE2222] pl-3">
              &ldquo;{mentor.role}&rdquo;
            </p>

            {/* Bio bullet points */}
            <div className="text-gray-500 text-sm leading-relaxed mb-5 space-y-1">
              <div className="font-medium text-gray-700">
                CEO &amp; Managing Director at Rato Guras Technology with 7+
                years in UI/UX design.
              </div>
              <ul className="list-none pl-0 space-y-1.5 mt-2">
                {[
                  "7+ years of professional UI/UX design experience",
                  "Mentored 100+ UI/UX students",
                  "Expert in Figma, wireframing, prototyping & UX thinking",
                  "Experience working on real product and startup projects",
                  "Focused on project-based practical learning",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#CE2222] flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expertise Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {mentor.expertise.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="bg-[#CE2222]/8 text-[#CE2222] text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full border border-[#CE2222]/15"
                >
                  {skill}
                </span>
              ))}
              {mentor.expertise.length > 4 && (
                <span className="text-gray-400 text-[10px] font-bold px-2 py-1">
                  +{mentor.expertise.length - 4} More
                </span>
              )}
            </div>

            {/* Social links */}
            <div className="flex items-center pt-4 border-t border-gray-100 mt-auto group-hover:border-[#CE2222]/20 transition-colors">
              <div className="flex gap-2">
                <a
                  href="https://www.facebook.com/rato.guras.technology/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#CE2222] hover:border-[#CE2222]/30 hover:bg-[#CE2222]/5 transition-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/rato-guras/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#CE2222] hover:border-[#CE2222]/30 hover:bg-[#CE2222]/5 transition-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
