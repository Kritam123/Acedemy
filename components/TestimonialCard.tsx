"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export default function TestimonialCard({
  testimonial,
  index = 0,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl border border-card-border p-6 shadow-sm hover:shadow-lg transition-all duration-300"
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < testimonial.rating
                ? "text-yellow-500 fill-yellow-500"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Review */}
      <p className="text-text-muted text-sm leading-relaxed mb-6">
        &ldquo;{testimonial.review}&rdquo;
      </p>

      {/* Student Info */}
      <div className="flex items-center gap-3 pt-4 border-t border-card-border">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-sm font-bold">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="text-text-dark text-sm font-semibold">
            {testimonial.name}
          </p>
          <p className="text-text-muted text-xs">{testimonial.course}</p>
        </div>
      </div>
    </motion.div>
  );
}
