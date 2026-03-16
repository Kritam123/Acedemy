"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2, Plus, Trash2 } from "lucide-react";
import Link from "next/link";

export default function CreateCoursePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "Advanced React Patterns",
    slug: "advanced-react-patterns",
    subtitle: "Learn how to write scalable React code",
    category: "Full-Stack Web Development",
    level: "Advanced",
    price: "Rs. 15000",
    duration: "8 Weeks",
    instructor_name: "Jane Doe",
    instructor_slug: "jane-doe",
    instructor_bio: "Frontend architect with 10 years of experience.",
    youtube_id: "dQw4w9WgXcQ",
    short_description: "Master React hooks, context, and performance optimization techniques.",
    description: "This course goes deep into React architecture, performance optimizations, and state management...",
    rating: 0,
    students: 0,
    language: "English / Nepali",
    certificate: true,
    projects: 5,
    who_is_for: ["Intermediate React Developers", "Frontend Engineers"],
    requirements: ["Basic React Knowledge", "JavaScript Fundamentals"],
    outcomes: ["Build scalable React Apps", "Optimize Performance"],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        shortDescription: formData.short_description,
        instructor: formData.instructor_name,
        instructorSlug: formData.instructor_slug,
        targetAudience: formData.who_is_for,
      };
      
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to create course");
      }
      
      router.push("/admin/courses");
    } catch (err: any) {
      console.error(err);
      alert("Failed to create course: " + (err.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as any;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'number' ? parseFloat(value) : value 
    }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/admin/courses" className="p-2 hover:bg-white rounded-xl border border-transparent hover:border-card-border transition-all">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-3xl font-black font-[var(--font-heading)]">Create New Course</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 pb-20">
        {/* Basic Info */}
        <div className="bg-white p-8 rounded-3xl border border-card-border shadow-sm space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <div className="w-2 h-6 bg-primary rounded-full" />
            Basic Information
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Course Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                required
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="e.g. Next.js Mastery"
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Subtitle</label>
              <input
                type="text"
                name="subtitle"
                value={formData.subtitle}
                required
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="e.g. Master the latest React framework"
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Slug (URL friendly)</label>
              <input
                type="text"
                name="slug"
                value={formData.slug}
                required
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="nextjs-mastery"
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Category</label>
              <select
                name="category"
                value={formData.category}
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                onChange={handleChange}
              >
                <option>Full-Stack Web Development</option>
                <option>Frontend Development</option>
                <option>Backend Development</option>
                <option>UI/UX Design</option>
                <option>DevOps & Cloud</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Level</label>
              <select
                name="level"
                value={formData.level}
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                onChange={handleChange}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-text-muted ml-1">Short Description</label>
            <textarea
              name="short_description"
              value={formData.short_description}
              rows={2}
              className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
              placeholder="A brief summary for the card..."
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Media & Details */}
        <div className="bg-white p-8 rounded-3xl border border-card-border shadow-sm space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <div className="w-2 h-6 bg-yellow-500 rounded-full" />
            Course Details & Media
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">YouTube ID (for preview)</label>
              <input
                type="text"
                name="youtube_id"
                value={formData.youtube_id}
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="dQw4w9WgXcQ"
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Price Label</label>
              <input
                type="text"
                name="price"
                value={formData.price}
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="FREE or Rs. 5000"
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-text-muted ml-1">Full Description</label>
            <textarea
              name="description"
              value={formData.description}
              rows={5}
              className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
              placeholder="Detailed course curriculum and info..."
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Instructor */}
        <div className="bg-white p-8 rounded-3xl border border-card-border shadow-sm space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <div className="w-2 h-6 bg-purple-500 rounded-full" />
            Instructor Assignment
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Instructor Name</label>
              <input
                type="text"
                name="instructor_name"
                value={formData.instructor_name}
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="John Doe"
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Instructor Slug</label>
              <input
                type="text"
                name="instructor_slug"
                value={formData.instructor_slug}
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="john-doe"
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Link
            href="/admin/courses"
            className="px-8 py-4 rounded-2xl font-bold text-text-muted hover:bg-white border border-transparent hover:border-card-border transition-all"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all hover:shadow-xl hover:shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />}
            Save Course
          </button>
        </div>
      </form>
    </div>
  );
}
