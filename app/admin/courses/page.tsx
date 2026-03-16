"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Edit2, Trash2, ExternalLink, Loader2, Users, Star } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import EditModal, { ModalInput, ModalSelect } from "@/components/ui/edit-modal";

interface Course {
  id: string;
  slug: string;
  title: string;
  category: string;
  level: string;
  instructor: string;
  students: number;
  price: string;
  duration: string;
  featured: boolean;
  modules: { id: string; title: string; lessons: unknown[] }[];
}

export default function AdminCoursesPage() {
  const [coursesList, setCoursesList] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editCourse, setEditCourse] = useState<Course | null>(null);
  const [editForm, setEditForm] = useState({ title: "", category: "", level: "", price: "", duration: "" });
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => { loadCourses(); }, []);

  async function loadCourses() {
    try {
      setLoading(true);
      const res = await fetch("/api/courses");
      const data = await res.json();
      setCoursesList(data);
    } catch { toast("Failed to load courses", "error"); }
    finally { setLoading(false); }
  }

  async function deleteCourse(id: string, title: string) {
    if (!confirm("Are you sure you want to delete this course?")) return;
    try {
      const res = await fetch(`/api/courses/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setCoursesList(prev => prev.filter(c => c.id !== id));
      toast(`"${title}" has been deleted`, "success");
    } catch { toast("Failed to delete course", "error"); }
  }

  async function toggleFeatured(course: Course) {
    const newFeatured = !course.featured;
    try {
      const res = await fetch(`/api/courses/${course.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: newFeatured }),
      });
      if (!res.ok) throw new Error();
      const updated = await res.json();
      
      // If turning on, unfeatured all others in state too (since only one can be featured likely, or just update this one)
      // The API implementation for PATCH toggles, but here we update the list
      setCoursesList(prev => prev.map(c => {
        if (c.id === course.id) return updated;
        if (newFeatured) return { ...c, featured: false }; // Assuming only one can be featured
        return c;
      }));
      
      if (newFeatured) {
        toast(`"${course.title}" is now the Featured Course on the homepage`, "success");
      } else {
        toast(`"${course.title}" removed from Featured`, "info");
      }
    } catch { toast("Failed to update featured status", "error"); }
  }

  function openEdit(course: Course) {
    setEditCourse(course);
    setEditForm({ title: course.title, category: course.category, level: course.level, price: course.price, duration: course.duration });
  }

  async function saveEdit() {
    if (!editCourse) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/courses/${editCourse.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      if (!res.ok) throw new Error();
      const updated = await res.json();
      setCoursesList(prev => prev.map(c => c.id === editCourse.id ? updated : c));
      toast(`"${editForm.title}" updated successfully`, "success");
      setEditCourse(null);
    } catch { toast("Failed to update course", "error"); }
    finally { setSaving(false); }
  }

  const filteredCourses = coursesList.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input type="text" placeholder="Search courses..." className="w-full pl-12 pr-4 py-3 rounded-2xl border border-card-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Link href="/admin/courses/create" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-bold transition-all hover:shadow-lg hover:shadow-primary/25 whitespace-nowrap">
          <Plus className="w-5 h-5" /> Add New Course
        </Link>
      </div>

      <div className="bg-white border border-card-border rounded-3xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-text-muted gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p className="font-bold text-sm tracking-widest uppercase">Loading Courses...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-bg/50 border-b border-card-border">
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Course Info</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Instructor</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Featured</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Stats</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border">
                {filteredCourses.map((course) => (
                  <tr key={course.slug} className="hover:bg-light-bg/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold border ${course.featured ? 'bg-yellow-500/10 text-yellow-600 border-yellow-500/30' : 'bg-primary/5 text-primary border-card-border'}`}>{course.title.charAt(0)}</div>
                        <div>
                          <p className="text-sm font-bold group-hover:text-primary transition-colors flex items-center gap-2">
                            {course.title}
                            {course.featured && <span className="text-[9px] bg-yellow-500/10 text-yellow-600 px-1.5 py-0.5 rounded-md font-black uppercase border border-yellow-500/20">⭐ Featured</span>}
                          </p>
                          <p className="text-[10px] text-text-muted uppercase font-bold">{course.category} • {course.level}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-[10px] text-white font-bold">{course.instructor.charAt(0)}</div>
                        <p className="text-xs font-semibold">{course.instructor}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleFeatured(course)}
                        className={`relative w-12 h-7 rounded-full transition-all duration-300 ${course.featured ? 'bg-yellow-500 shadow-lg shadow-yellow-500/30' : 'bg-gray-200 hover:bg-gray-300'}`}
                      >
                        <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 flex items-center justify-center ${course.featured ? 'left-6' : 'left-1'}`}>
                          {course.featured && <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />}
                        </div>
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4 text-xs font-bold text-text-muted">
                        <div className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.students}</div>
                        <div className="flex items-center gap-1"><Edit2 className="w-3 h-3" /> {course.modules.length} Modules</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(course)} className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary rounded-lg transition-all border border-transparent hover:border-primary/20"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => deleteCourse(course.id, course.title)} className="p-2 hover:bg-red-50 text-text-muted hover:text-red-500 rounded-lg transition-all border border-transparent hover:border-red-200"><Trash2 className="w-4 h-4" /></button>
                        <Link href={`/courses/${course.slug}`} target="_blank" className="p-2 hover:bg-blue-50 text-text-muted hover:text-blue-500 rounded-lg transition-all border border-transparent hover:border-blue-200"><ExternalLink className="w-4 h-4" /></Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <EditModal isOpen={!!editCourse} onClose={() => setEditCourse(null)} title="Edit Course" onSave={saveEdit} saving={saving}>
        <ModalInput label="Title" value={editForm.title} onChange={(v) => setEditForm({ ...editForm, title: v })} />
        <div className="grid grid-cols-2 gap-4">
          <ModalInput label="Category" value={editForm.category} onChange={(v) => setEditForm({ ...editForm, category: v })} />
          <ModalSelect label="Level" value={editForm.level} onChange={(v) => setEditForm({ ...editForm, level: v })} options={[{ value: "Beginner", label: "Beginner" }, { value: "Intermediate", label: "Intermediate" }, { value: "Advanced", label: "Advanced" }]} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <ModalInput label="Price" value={editForm.price} onChange={(v) => setEditForm({ ...editForm, price: v })} />
          <ModalInput label="Duration" value={editForm.duration} onChange={(v) => setEditForm({ ...editForm, duration: v })} />
        </div>
      </EditModal>
    </div>
  );
}
