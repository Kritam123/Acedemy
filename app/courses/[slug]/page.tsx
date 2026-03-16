"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import CourseDetailClient from "./CourseDetailClient";

export default function CourseDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [course, setCourse] = useState<any>(null);
  const [relatedCourses, setRelatedCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    Promise.all([
      fetch(`/api/courses/by-slug/${slug}`).then(r => r.ok ? r.json() : null),
      fetch("/api/courses").then(r => r.json()),
    ])
      .then(([courseData, allCourses]) => {
        if (!courseData) { router.push("/courses"); return; }
        setCourse(courseData);
        setRelatedCourses(allCourses.filter((c: any) => c.slug !== slug).slice(0, 3));
        setLoading(false);
      })
      .catch(() => { router.push("/courses"); });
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
