"use client";

import { useEffect, useState } from "react";
import CourseCard from "@/components/CourseCard";
import SectionWrapper, { SectionHeader } from "@/components/SectionWrapper";

export default function CoursesPage() {
  const [coursesList, setCoursesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/courses")
      .then(r => r.json())
      .then(data => { setCoursesList(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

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
          {coursesList.map((course, index) => (
            <CourseCard key={course.slug} course={course} index={index} />
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
