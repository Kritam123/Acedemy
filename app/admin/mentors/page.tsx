"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Edit2, Trash2, ExternalLink, Loader2, Linkedin, Github } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/components/ui/toast";
import EditModal, { ModalInput, ModalTextarea } from "@/components/ui/edit-modal";

interface MentorItem { id: string; slug: string; name: string; title: string; role: string; bio: string; expertise: string[]; linkedin: string; github: string; }

export default function AdminMentorsPage() {
  const [mentorsList, setMentorsList] = useState<MentorItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editMentor, setEditMentor] = useState<MentorItem | null>(null);
  const [editForm, setEditForm] = useState({ name: "", title: "", role: "", bio: "" });
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => { loadMentors(); }, []);

  async function loadMentors() {
    try { setLoading(true); const res = await fetch("/api/mentors"); setMentorsList(await res.json()); }
    catch { toast("Failed to load mentors", "error"); }
    finally { setLoading(false); }
  }

  async function deleteMentor(id: string, name: string) {
    if (!confirm("Are you sure you want to delete this mentor?")) return;
    try {
      const res = await fetch(`/api/mentors/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setMentorsList(prev => prev.filter(m => m.id !== id));
      toast(`"${name}" has been deleted`, "success");
    } catch { toast("Failed to delete mentor", "error"); }
  }

  function openEdit(m: MentorItem) {
    setEditMentor(m);
    setEditForm({ name: m.name, title: m.title, role: m.role, bio: m.bio });
  }

  async function saveEdit() {
    if (!editMentor) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/mentors/${editMentor.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editForm) });
      if (!res.ok) throw new Error();
      const updatedMentor = await res.json();
      setMentorsList(prev => prev.map(m => m.id === editMentor.id ? updatedMentor : m));
      toast(`"${editForm.name}" updated successfully`, "success");
      setEditMentor(null);
    } catch { toast("Failed to update mentor", "error"); }
    finally { setSaving(false); }
  }

  const filteredMentors = mentorsList.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input type="text" placeholder="Search mentors..." className="w-full pl-12 pr-4 py-3 rounded-2xl border border-card-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Link href="/admin/mentors/create" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-bold transition-all hover:shadow-lg hover:shadow-primary/25 whitespace-nowrap"><Plus className="w-5 h-5" /> Add New Mentor</Link>
      </div>

      <div className="bg-white border border-card-border rounded-3xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-text-muted gap-4"><Loader2 className="w-10 h-10 animate-spin text-primary" /><p className="font-bold text-sm tracking-widest uppercase">Loading Mentors...</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead><tr className="bg-light-bg/50 border-b border-card-border">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Mentor Info</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Expertise</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Social</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted text-right">Actions</th>
              </tr></thead>
              <tbody className="divide-y divide-card-border">
                {filteredMentors.map((mentor) => (
                  <tr key={mentor.slug} className="hover:bg-light-bg/30 transition-colors group">
                    <td className="px-6 py-4"><div className="flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold shadow-lg shadow-primary/10">{mentor.name.charAt(0)}</div><div><p className="text-sm font-bold group-hover:text-primary transition-colors">{mentor.name}</p><p className="text-[10px] text-text-muted uppercase font-bold">{mentor.title}</p></div></div></td>
                    <td className="px-6 py-4"><div className="flex flex-wrap gap-1">{mentor.expertise.slice(0, 3).map(s => <span key={s} className="bg-primary/5 text-primary text-[10px] font-bold px-2 py-0.5 rounded-md">{s}</span>)}{mentor.expertise.length > 3 && <span className="text-[10px] font-bold text-text-muted">+{mentor.expertise.length - 3} more</span>}</div></td>
                    <td className="px-6 py-4"><div className="flex items-center gap-2">{mentor.linkedin && <Linkedin className="w-4 h-4 text-text-muted hover:text-[#0A66C2] cursor-pointer" />}{mentor.github && <Github className="w-4 h-4 text-text-muted hover:text-black cursor-pointer" />}</div></td>
                    <td className="px-6 py-4 text-right"><div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(mentor)} className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary rounded-lg transition-all border border-transparent hover:border-primary/20"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => deleteMentor(mentor.id, mentor.name)} className="p-2 hover:bg-red-50 text-text-muted hover:text-red-500 rounded-lg transition-all border border-transparent hover:border-red-200"><Trash2 className="w-4 h-4" /></button>
                      <Link href={`/mentors/${mentor.slug}`} target="_blank" className="p-2 hover:bg-blue-50 text-text-muted hover:text-blue-500 rounded-lg transition-all border border-transparent hover:border-blue-200"><ExternalLink className="w-4 h-4" /></Link>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <EditModal isOpen={!!editMentor} onClose={() => setEditMentor(null)} title="Edit Mentor" onSave={saveEdit} saving={saving}>
        <ModalInput label="Name" value={editForm.name} onChange={v => setEditForm({ ...editForm, name: v })} />
        <ModalInput label="Title" value={editForm.title} onChange={v => setEditForm({ ...editForm, title: v })} />
        <ModalInput label="Role" value={editForm.role} onChange={v => setEditForm({ ...editForm, role: v })} />
        <ModalTextarea label="Bio" value={editForm.bio} onChange={v => setEditForm({ ...editForm, bio: v })} rows={4} />
      </EditModal>
    </div>
  );
}
