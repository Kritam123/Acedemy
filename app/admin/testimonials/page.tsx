"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Edit2, Trash2, Star, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import EditModal, { ModalInput, ModalTextarea, ModalSelect } from "@/components/ui/edit-modal";

interface TestimonialItem { id: string; name: string; course: string; rating: number; review: string; }

export default function AdminTestimonialsPage() {
  const [list, setList] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editItem, setEditItem] = useState<TestimonialItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", course: "", rating: "5", review: "" });
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => { load(); }, []);

  async function load() {
    try { setLoading(true); const res = await fetch("/api/testimonials"); setList(await res.json()); }
    catch { toast("Failed to load testimonials", "error"); }
    finally { setLoading(false); }
  }

  async function deleteItem(id: string, name: string) {
    if (!confirm("Delete this testimonial?")) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setList(prev => prev.filter(t => t.id !== id));
      toast(`Testimonial by "${name}" deleted`, "success");
    } catch { toast("Failed to delete testimonial", "error"); }
  }

  function openAdd() {
    setIsAdding(true);
    setEditForm({ name: "", course: "", rating: "5", review: "" });
  }

  function openEdit(t: TestimonialItem) {
    setEditItem(t);
    setEditForm({ name: t.name, course: t.course, rating: String(t.rating), review: t.review });
  }

  async function save() {
    setSaving(true);
    try {
      const isNew = isAdding;
      const url = isNew ? "/api/testimonials" : `/api/testimonials/${editItem?.id}`;
      const method = isNew ? "POST" : "PUT";
      
      const res = await fetch(url, { 
        method, 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ ...editForm, rating: parseInt(editForm.rating) }) 
      });
      
      if (!res.ok) throw new Error();
      const savedItem = await res.json();
      
      if (isNew) {
        setList(prev => [savedItem, ...prev]);
        toast(`Testimonial added successfully`, "success");
      } else {
        setList(prev => prev.map(t => t.id === editItem?.id ? savedItem : t));
        toast(`Testimonial updated successfully`, "success");
      }
      
      setEditItem(null);
      setIsAdding(false);
    } catch { toast(`Failed to ${isAdding ? 'add' : 'update'} testimonial`, "error"); }
    finally { setSaving(false); }
  }

  const filtered = list.filter(t => t.name.toLowerCase().includes(search.toLowerCase()) || t.course.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input type="text" placeholder="Search testimonials..." className="w-full pl-12 pr-4 py-3 rounded-2xl border border-card-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-bold transition-all hover:shadow-lg hover:shadow-primary/25 whitespace-nowrap"><Plus className="w-5 h-5" /> Add Testimonial</button>
      </div>

      <div className="bg-white border border-card-border rounded-3xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-text-muted gap-4"><Loader2 className="w-10 h-10 animate-spin text-primary" /><p className="font-bold text-sm tracking-widest uppercase">Loading Reviews...</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead><tr className="bg-light-bg/50 border-b border-card-border">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Student</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Course</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Review</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted text-right">Actions</th>
              </tr></thead>
              <tbody className="divide-y divide-card-border">
                {filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-light-bg/30 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary font-bold">{t.name.charAt(0)}</div><p className="text-sm font-bold">{t.name}</p></div></td>
                    <td className="px-6 py-4 whitespace-nowrap"><p className="text-xs font-semibold text-text-dark">{t.course}</p><div className="flex gap-0.5 mt-1">{[1,2,3,4,5].map(star => <Star key={star} className={`w-3 h-3 ${star <= t.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-200'}`} />)}</div></td>
                    <td className="px-6 py-4"><p className="text-xs text-text-muted min-w-[200px] line-clamp-2 italic">&ldquo;{t.review}&rdquo;</p></td>
                    <td className="px-6 py-4 text-right"><div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(t)} className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary rounded-lg transition-all border border-transparent hover:border-primary/20"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => deleteItem(t.id, t.name)} className="p-2 hover:bg-red-50 text-text-muted hover:text-red-500 rounded-lg transition-all border border-transparent hover:border-red-200"><Trash2 className="w-4 h-4" /></button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <EditModal isOpen={!!editItem || isAdding} onClose={() => { setEditItem(null); setIsAdding(false); }} title={isAdding ? "Add Testimonial" : "Edit Testimonial"} onSave={save} saving={saving}>
        <ModalInput label="Student Name" value={editForm.name} onChange={v => setEditForm({ ...editForm, name: v })} />
        <ModalInput label="Course" value={editForm.course} onChange={v => setEditForm({ ...editForm, course: v })} />
        <ModalSelect label="Rating" value={editForm.rating} onChange={v => setEditForm({ ...editForm, rating: v })} options={[{value:"5",label:"⭐⭐⭐⭐⭐ 5"},{value:"4",label:"⭐⭐⭐⭐ 4"},{value:"3",label:"⭐⭐⭐ 3"},{value:"2",label:"⭐⭐ 2"},{value:"1",label:"⭐ 1"}]} />
        <ModalTextarea label="Review" value={editForm.review} onChange={v => setEditForm({ ...editForm, review: v })} rows={4} />
      </EditModal>
    </div>
  );
}
