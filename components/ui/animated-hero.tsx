"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const [featuredCourse, setFeaturedCourse] = useState<any>(null);

  const titles = useMemo(
    () => [
      "innovative",
      "practical",
      "industry-ready",
      "career-changing",
      "project-based",
    ],
    [],
  );

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((data) => {
        const featured = data.find((c: any) => c.featured);
        setFeaturedCourse(featured || data[0] || null);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 py-20 lg:py-40 items-center justify-center flex-col">
          <div>
            <Button variant="secondary" size="sm" className="gap-4" asChild>
              <Link href="/about">
                Nepal&apos;s Premier Tech Academy{" "}
                <MoveRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl max-w-2xl tracking-tighter text-center font-regular text-text-dark">
              <span className="text-text-dark">Tech education that is</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-semibold gradient-text"
                    initial={{ opacity: 0, y: "-100" }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? { y: 0, opacity: 1 }
                        : { y: titleNumber > index ? -150 : 150, opacity: 0 }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-lg md:text-xl font-medium leading-relaxed tracking-tight text-text-dark max-w-2xl text-center">
              Master in-demand tech skills through practical, project-based
              learning guided by experienced industry mentors.
            </p>
            <p className="text-base md:text-lg leading-relaxed tracking-tight text-text-muted max-w-xl text-center mx-auto">
              Join 1,200+ students who are building successful careers through
              hands-on training at Rato Guras Technology Academy.
            </p>
          </div>
          <div className="flex flex-row gap-3 relative z-10">
            <Button
              size="lg"
              className="gap-4 border-card-border"
              variant="outline"
              asChild
            >
              <Link href="/contact">
                Get in touch <PhoneCall className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              className="gap-4 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
              asChild
            >
              <Link href="/courses">
                Explore Courses <MoveRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* Highlighted Course Card */}
          {featuredCourse && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="mt-16 w-full relative group z-10"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-red-500/30 to-red-600/30 rounded-2xl blur-md opacity-40 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative bg-white/95 backdrop-blur-sm border border-red-500/20 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col sm:flex-row gap-6 items-center w-full">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-br from-red-500/10 to-red-600/5 flex items-center justify-center shrink-0 border border-red-500/20 shadow-inner group-hover:scale-105 transition-transform duration-300">
                  <span className="text-3xl font-black text-red-600 font-[var(--font-heading)] uppercase">
                    {featuredCourse.title.charAt(0)}
                  </span>
                </div>

                <div className="flex-1 min-w-0 text-center sm:text-left w-full">
                  <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
                    <span className="px-2.5 py-1 rounded text-[10px] uppercase font-bold bg-red-500/10 text-red-600 border border-red-500/20 whitespace-nowrap">
                      Featured Course
                    </span>
                    <span className="text-sm font-bold text-text-muted truncate flex items-center gap-1.5">
                      <Clock className="w-4 h-4 inline pb-[1px]" />
                      {featuredCourse.duration}
                    </span>
                  </div>
                  <h3 className="font-bold text-text-dark text-xl sm:text-2xl truncate font-[var(--font-heading)] pr-2 mb-1">
                    {featuredCourse.title}
                  </h3>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-bold text-text-dark">
                      {featuredCourse.rating}
                    </span>
                    <span className="text-xs text-text-muted ml-1">
                      ({featuredCourse.students}+ students)
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto sm:pl-6 sm:border-l border-t sm:border-t-0 border-card-border/50 pt-4 sm:pt-0 gap-4 sm:gap-0">
                  <div className="flex flex-col items-start sm:items-end">
                    <span className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">
                      Tuition Fee
                    </span>
                    <span className="font-black text-red-600 text-lg sm:text-xl sm:mb-3 font-[var(--font-heading)]">
                      {featuredCourse.price}
                    </span>
                  </div>
                  <Link
                    href={`/courses/${featuredCourse.slug}`}
                    className="inline-flex items-center justify-center bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20 rounded-xl px-6 py-2.5 sm:py-3 text-sm font-bold transition-all hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export { Hero };
