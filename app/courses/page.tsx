"use client";

import { useEffect, useState } from "react";
import CourseCard from "@/components/CourseCard";
import SectionWrapper, { SectionHeader } from "@/components/SectionWrapper";
import { Course } from "@/data/courses";

const staticCourses: Course[] = [
  {
    slug: "frontend-development",
    title: "Frontend Development",
    subtitle: "Build modern, responsive user interfaces",
    description: "Coming Soon",
    shortDescription: "Coming Soon",
    thumbnail: "",
    duration: "1 month",
    level: "Beginner",
    language: "Nepali / English",
    certificate: true,
    projects: 0,
    instructor: "Rato Guras Mentor",
    instructorSlug: "",
    instructorImage: "",
    instructorBio: "",
    rating: 0,
    students: 0,
    price: "0",
    youtubeId: "",
    category: "Web Development",
    whoIsFor: [],
    requirements: [],
    outcomes: [],
  },
  {
    slug: "backend-development",
    title: "Backend Development",
    subtitle: "Build powerful server-side applications",
    description: "Coming Soon",
    shortDescription: "Coming Soon",
    thumbnail: "",
    duration: "1 month",
    level: "Beginner",
    language: "Nepali / English",
    certificate: true,
    projects: 0,
    instructor: "Rato Guras Mentor",
    instructorSlug: "",
    instructorImage: "",
    instructorBio: "",
    rating: 0,
    students: 0,
    price: "0",
    youtubeId: "",
    category: "Web Development",
    whoIsFor: [],
    requirements: [],
    outcomes: [],
  },
];

export default function CoursesPage() {
  const [coursesList, setCoursesList] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((data) => {
        setCoursesList(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const allCourses = [...coursesList, ...staticCourses];

  return (
    <SectionWrapper id="courses" variant="light" className="bg-light-bg-alt">
      <SectionHeader
        badge="Our Courses"
        title="Industry-Driven Curriculum"
        description="Choose from our carefully crafted courses designed to take you from beginner to job-ready professional."
        light
      />
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {allCourses.map((course, index) => (
            <CourseCard key={course.slug} course={course} index={index} />
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
