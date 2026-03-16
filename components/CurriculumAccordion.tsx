"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, PlayCircle, Clock } from "lucide-react";
import { CourseModule } from "@/data/courses";

interface CurriculumAccordionProps {
  modules: CourseModule[];
}

export default function CurriculumAccordion({ modules }: CurriculumAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {modules.map((module, index) => {
        const isOpen = openIndex === index;
        const totalDuration = module.lessons.reduce((acc, l) => {
          const parts = l.duration.match(/(\d+)h?\s*(\d+)?m?/);
          if (!parts) return acc;
          return acc + (parseInt(parts[1]) || 0) * 60 + (parseInt(parts[2]) || 0);
        }, 0);
        const hours = Math.floor(totalDuration / 60);
        const mins = totalDuration % 60;

        return (
          <div
            key={index}
            className={`bg-white rounded-2xl border transition-all duration-300 ${
              isOpen ? "border-primary/30 shadow-md ring-1 ring-primary/5" : "border-card-border shadow-sm"
            } overflow-hidden`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className={`w-full flex items-center justify-between p-5 text-left transition-colors ${
                isOpen ? "bg-primary/[0.02]" : "hover:bg-light-bg/50"
              }`}
            >
              <div className="flex items-center gap-4">
                <span className={`w-10 h-10 rounded-xl text-sm font-black flex items-center justify-center flex-shrink-0 transition-colors ${
                  isOpen ? "bg-primary text-white" : "bg-primary/10 text-primary"
                }`}>
                  {index + 1}
                </span>
                <div>
                  <h4 className={`font-bold transition-colors ${
                    isOpen ? "text-primary text-base sm:text-lg" : "text-text-dark text-sm sm:text-base"
                  }`}>
                    {module.title}
                  </h4>
                  <div className="flex items-center gap-2 text-text-muted text-xs mt-1 font-medium">
                    <span className="flex items-center gap-1">
                      <PlayCircle className="w-3 h-3" />
                      {module.lessons.length} lessons
                    </span>
                    <span className="w-1 h-1 rounded-full bg-card-border" />
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {hours > 0 ? `${hours}h ` : ""}
                      {mins > 0 ? `${mins}m` : ""}
                    </span>
                  </div>
                </div>
              </div>
              <div className={`p-2 rounded-full transition-all duration-300 ${
                isOpen ? "bg-primary/10 text-primary rotate-180" : "text-text-muted"
              }`}>
                <ChevronDown className="w-5 h-5" />
              </div>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <div className="px-5 pb-6 pt-2 space-y-2">
                    {module.lessons.map((lesson, lIndex) => (
                      <div
                        key={lIndex}
                        className="group flex items-center justify-between py-3 px-4 rounded-xl hover:bg-light-bg border border-transparent hover:border-card-border/50 transition-all active:scale-[0.98]"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-2 h-2 rounded-full bg-primary/20 group-hover:bg-primary transition-colors flex-shrink-0" />
                          <span className="text-sm text-text-dark font-medium truncate">
                            {lesson.title}
                          </span>
                          {lesson.preview && (
                            <span className="text-[10px] bg-green-500/10 text-green-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                              Preview
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-text-muted text-xs flex-shrink-0 font-medium ml-4">
                          <span className="group-hover:text-primary transition-colors">{lesson.duration}</span>
                          <PlayCircle className="w-4 h-4 text-card-border group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
