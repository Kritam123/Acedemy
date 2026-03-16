"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import CourseDetailClient from "./CourseDetailClient";
import { Course } from "@/data/courses";

const advancedUiUxStaticCourse: Course = {
  slug: "advanced-uiux-patterns",
  title: "Advanced UI/UX Patterns",
  subtitle:
    "Start your UI/UX journey with practical, industry-focused training",
  description:
    "This course is designed to help beginners start their journey in UI/UX design with practical experience and industry-relevant skills.",
  shortDescription:
    "Hands-on UI/UX training with real projects, portfolio guidance, and interview preparation.",
  thumbnail: "",
  duration: "1 Month",
  level: "Beginner",
  language: "Nepali / English",
  certificate: true,
  projects: 8,
  instructor: "Adish Dahal",
  instructorSlug: "adish-dahal",
  instructorImage: "",
  instructorBio:
    "UI/UX designer and mentor with experience in designing real digital products and helping beginners start their careers in tech.",
  rating: 4.9,
  students: 120,
  price: "Rs. 16,000",
  youtubeId: "",
  category: "UI/UX Design",
  whoIsFor: [
    "Students who want to start a career in UI/UX design",
    "Beginners who want to learn design from scratch",
    "Developers who want to improve product design skills",
    "Freelancers who want to start design projects",
    "Anyone interested in designing websites and mobile apps",
  ],
  requirements: [
    "Basic computer knowledge",
    "Interest in design and creativity",
    "Willingness to practice regularly",
  ],
  outcomes: [
    "Understand UX principles and user psychology",
    "Design modern UI interfaces",
    "Create wireframes and user flows",
    "Build high-fidelity designs",
    "Create interactive prototypes",
    "Design mobile and web interfaces",
    "Conduct basic usability thinking",
    "Build a portfolio that attracts clients or jobs",
  ],
  modules: [
    {
      title: "Module 1: UI/UX Foundations",
      lessons: [
        { title: "Introduction to UI/UX", duration: "1h 30m", preview: true },
        { title: "Design Thinking Basics", duration: "2h 00m" },
        { title: "User Psychology", duration: "1h 30m" },
      ],
    },
    {
      title: "Module 2: Wireframing and Flows",
      lessons: [
        { title: "Wireframe Fundamentals", duration: "2h 00m" },
        { title: "User Flow Mapping", duration: "1h 45m" },
        { title: "Practical Exercise", duration: "2h 30m" },
      ],
    },
    {
      title: "Module 3: Visual UI Design",
      lessons: [
        { title: "Typography and Color", duration: "2h 00m" },
        { title: "Designing High-Fidelity Screens", duration: "2h 30m" },
        { title: "Mobile and Web Patterns", duration: "2h 00m" },
      ],
    },
    {
      title: "Module 4: Portfolio and Career",
      lessons: [
        { title: "Portfolio Building", duration: "2h 00m" },
        { title: "Resume and LinkedIn Optimization", duration: "1h 30m" },
        { title: "Mock Interview Session", duration: "1h 30m" },
      ],
    },
  ],
  downloads: [
    { name: "Course Syllabus", type: "PDF" },
    { name: "Practice Worksheets", type: "PDF" },
    { name: "Portfolio Checklist", type: "PDF" },
  ],
};

export default function CourseDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);
  const [relatedCourses, setRelatedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    const currentSlug = Array.isArray(slug) ? slug[0] : slug;

    if (currentSlug === "advanced-uiux-patterns") {
      setCourse(advancedUiUxStaticCourse);
      fetch("/api/courses")
        .then((r) => r.json())
        .then((allCourses) => {
          setRelatedCourses(
            allCourses
              .filter((c: Course) => c.slug !== currentSlug)
              .slice(0, 3),
          );
          setLoading(false);
        })
        .catch(() => setLoading(false));
      return;
    }

    Promise.all([
      fetch(`/api/courses/by-slug/${currentSlug}`).then((r) =>
        r.ok ? r.json() : null,
      ),
      fetch("/api/courses").then((r) => r.json()),
    ])
      .then(([courseData, allCourses]) => {
        if (!courseData) {
          router.push("/courses");
          return;
        }
        setCourse(courseData);
        setRelatedCourses(
          allCourses.filter((c: Course) => c.slug !== currentSlug).slice(0, 3),
        );
        setLoading(false);
      })
      .catch(() => {
        router.push("/courses");
      });
  }, [slug, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!course) return null;

  return <CourseDetailClient course={course} relatedCourses={relatedCourses} />;
}
