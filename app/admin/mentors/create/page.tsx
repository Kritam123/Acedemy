"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2, Minus, Plus } from "lucide-react";
import Link from "next/link";

export default function CreateMentorPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    title: "",
    role: "Lead Instructor",
    expertise: ["React", "Node.js"],
    bio: "",
    philosophy: "",
    linkedin: "",
    github: "",
    twitter: "",
    youtube_id: "",
    achievements: ["Industry Expert"],
    skills: ["TypeScript", "Next.js"],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // await new Promise(resolve => setTimeout(resolve, 500));
      const res = await fetch("/api/mentors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          image: null, // No image upload yet
          experience: [], // Not handled in this form yet
          courseSlugs: []
        }),
      });
      if (!res.ok) throw new Error();
      router.push("/admin/mentors");
    } catch (err) {
      alert("Failed to create mentor");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (field: 'expertise' | 'skills' | 'achievements', index: number, value: string) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData(prev => ({ ...prev, [field]: newArray }));
  };

  const addArrayItem = (field: 'expertise' | 'skills' | 'achievements') => {
    setFormData(prev => ({ ...prev, [field]: [...prev[field], ""] }));
  };

  const removeArrayItem = (field: 'expertise' | 'skills' | 'achievements', index: number) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, [field]: newArray }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/admin/mentors" className="p-2 hover:bg-white rounded-xl border border-transparent hover:border-card-border transition-all">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-3xl font-black font-[var(--font-heading)]">Add New Mentor</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 pb-20">
        {/* Basic Info */}
        <div className="bg-white p-8 rounded-3xl border border-card-border shadow-sm space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <div className="w-2 h-6 bg-primary rounded-full" />
            Profile Information
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Full Name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="John Doe"
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Slug</label>
              <input
                type="text"
                name="slug"
                required
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="john-doe"
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Professional Title</label>
              <input
                type="text"
                name="title"
                required
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="Senior Software Engineer @ Google"
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text-muted ml-1">Academy Role</label>
              <input
                type="text"
                name="role"
                className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="Lead Web Instructor"
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="bg-white p-8 rounded-3xl border border-card-border shadow-sm space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <div className="w-2 h-6 bg-yellow-500 rounded-full" />
            Biography & Philosophy
          </h2>
          <div className="space-y-2">
            <label className="text-sm font-bold text-text-muted ml-1">Bio</label>
            <textarea
              name="bio"
              rows={4}
              className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
              placeholder="Tell us about the mentor's experience..."
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-text-muted ml-1">Teaching Philosophy</label>
            <textarea
              name="philosophy"
              rows={3}
              className="w-full px-5 py-3 rounded-2xl border border-card-border focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
              placeholder="How does this person teach?"
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Dynamic Lists */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-card-border shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Expertise</h2>
              <button type="button" onClick={() => addArrayItem('expertise')} className="p-2 hover:bg-primary/10 text-primary rounded-xl transition-all">
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              {formData.expertise.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    value={item}
                    onChange={(e) => handleArrayChange('expertise', i, e.target.value)}
                    className="flex-1 px-4 py-2 rounded-xl border border-card-border outline-none focus:border-primary transition-all text-sm"
                  />
                  <button type="button" onClick={() => removeArrayItem('expertise', i)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-card-border shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Skills</h2>
              <button type="button" onClick={() => addArrayItem('skills')} className="p-2 hover:bg-primary/10 text-primary rounded-xl transition-all">
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              {formData.skills.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    value={item}
                    onChange={(e) => handleArrayChange('skills', i, e.target.value)}
                    className="flex-1 px-4 py-2 rounded-xl border border-card-border outline-none focus:border-primary transition-all text-sm"
                  />
                  <button type="button" onClick={() => removeArrayItem('skills', i)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Link
            href="/admin/mentors"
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
            Save Mentor
          </button>
        </div>
      </form>
    </div>
  );
}
