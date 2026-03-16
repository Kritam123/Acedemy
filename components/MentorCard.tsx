"use client";

import { motion } from "framer-motion";
import Link from "next/link";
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
      whileHover={{ y: -10 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/mentors/${mentor.slug}`} className="group block h-full">
        <div className="relative bg-white rounded-3xl border border-card-border overflow-hidden h-full shadow-sm hover:shadow-2xl transition-all duration-500 ease-out">
          {/* Decorative Border Glow */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/10 rounded-3xl transition-colors duration-500" />
          
          {/* Photo Section */}
          <div className="relative h-64 bg-gradient-to-br from-dark-section via-dark-section-lighter to-primary/20 overflow-hidden">
            <motion.div 
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 flex items-center justify-center p-8"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(206,34,34,0.15),transparent)] opacity-60" />
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-5xl font-black shadow-2xl shadow-primary/30 border-4 border-white/10 ring-8 ring-primary/5">
                {mentor.name.charAt(0)}
              </div>
            </motion.div>
            
            {/* Visual Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-section/90 via-dark-section/40 to-transparent" />
            
            <div className="absolute bottom-5 left-6 right-6">
              <h3 className="text-white text-xl font-bold font-[var(--font-heading)] leading-tight mb-1 group-hover:text-primary transition-colors">
                {mentor.name}
              </h3>
              <p className="text-primary/90 text-sm font-medium tracking-wide uppercase text-[10px]">{mentor.title}</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-1 relative bg-white">
            <p className="text-text-muted text-sm leading-relaxed mb-6 font-medium italic">
              &ldquo;{mentor.role}&rdquo;
            </p>

            {/* Expertise Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {mentor.expertise.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="bg-primary/5 text-primary text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full border border-primary/10 shadow-sm"
                >
                  {skill}
                </span>
              ))}
              {mentor.expertise.length > 4 && (
                <span className="text-text-muted text-[10px] font-bold px-2 py-1">
                  +{mentor.expertise.length - 4} More
                </span>
              )}
            </div>

            {/* Social & CTA */}
            <div className="flex items-center justify-between pt-5 border-t border-card-border/50 mt-auto group-hover:border-primary/20 transition-colors">
              <div className="flex gap-2">
                {[
                  { label: "LI", show: !!mentor.linkedin },
                  { label: "GH", show: !!mentor.github }
                ].filter(s => s.show).map((social) => (
                  <span 
                    key={social.label}
                    className="w-9 h-9 rounded-xl bg-light-bg border border-card-border flex items-center justify-center text-text-muted text-[10px] font-black hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all shadow-sm"
                  >
                    {social.label}
                  </span>
                ))}
              </div>
              <span className="text-primary text-xs font-black uppercase tracking-widest group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                View Profile <span>→</span>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
