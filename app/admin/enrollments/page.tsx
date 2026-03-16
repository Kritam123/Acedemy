"use client";

import { useEffect, useState } from "react";
import { Search, UserPlus, BookOpen, Clock, Loader2, Edit2, Trash2, Mail, Monitor, Building } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import EditModal, { ModalSelect } from "@/components/ui/edit-modal";

interface Enrollment { 
  id: string; 
  course: { slug: string; title: string }; 
  firstName: string; 
  lastName: string; 
  email: string; 
  phone: string; 
  mode: string; 
  location: string; 
  status: string; 
  createdAt: string;
  studentImage?: string;
  paymentScreenshot?: string;
  motivation?: string;
  currentRole?: string;
}

export default function AdminEnrollmentsPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editItem, setEditItem] = useState<Enrollment | null>(null);
  const [editStatus, setEditStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => { load(); }, []);

  async function load() {
    try { setLoading(true); const res = await fetch("/api/enrollments"); setEnrollments(await res.json()); }
    catch { toast("Failed to load enrollments", "error"); }
    finally { setLoading(false); }
  }

  async function deleteItem(id: string, name: string) {
    if (!confirm("Delete this enrollment?")) return;
    try {
      const res = await fetch(`/api/enrollments/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setEnrollments(prev => prev.filter(e => e.id !== id));
      toast(`Enrollment for "${name}" deleted`, "success");
    } catch { toast("Failed to delete enrollment", "error"); }
  }

  function openEdit(en: Enrollment) {
    setEditItem(en);
    setEditStatus(en.status);
  }

  async function saveEdit() {
    if (!editItem) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/enrollments/${editItem.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: editStatus }) });
      if (!res.ok) throw new Error();
      setEnrollments(prev => prev.map(e => e.id === editItem.id ? { ...e, status: editStatus } : e));
      toast(`Status updated to "${editStatus}"`, "success");
      setEditItem(null);
    } catch { toast("Failed to update enrollment", "error"); }
    finally { setSaving(false); }
  }

  const filtered = enrollments.filter(e => `${e.firstName} ${e.lastName}`.toLowerCase().includes(search.toLowerCase()) || e.email.toLowerCase().includes(search.toLowerCase()) || e.course?.title?.toLowerCase().includes(search.toLowerCase()) || e.course?.slug?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input type="text" placeholder="Search enrollments..." className="w-full pl-12 pr-4 py-3 rounded-2xl border border-card-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="bg-white border border-card-border rounded-3xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-text-muted gap-4"><Loader2 className="w-10 h-10 animate-spin text-primary" /><p className="font-bold text-sm tracking-widest uppercase">Loading Enrollments...</p></div>
        ) : enrollments.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-text-muted gap-4"><UserPlus className="w-10 h-10 text-primary/30" /><p className="font-bold text-sm tracking-widest uppercase">No Enrollments Yet</p><p className="text-xs text-text-muted">Enrollments will appear here when students enroll.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead><tr className="bg-light-bg/50 border-b border-card-border">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Student</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Course</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Mode</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Status</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted text-right">Actions</th>
              </tr></thead>
              <tbody className="divide-y divide-card-border">
                {filtered.map((en) => (
                  <tr key={en.id} className="hover:bg-light-bg/30 transition-colors group">
                    <td className="px-6 py-4"><div><p className="text-sm font-bold">{en.firstName} {en.lastName}</p><div className="flex items-center gap-2 text-[10px] text-text-muted mt-1"><Mail className="w-3 h-3" /> {en.email}</div></div></td>
                    <td className="px-6 py-4 whitespace-nowrap"><div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary"><BookOpen className="w-4 h-4" /></div><p className="text-xs font-semibold">{en.course?.title || en.course?.slug?.replace(/-/g, ' ')}</p></div></td>
                    <td className="px-6 py-4"><span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${en.mode === 'online' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>{en.mode === 'online' ? <Monitor className="w-3 h-3" /> : <Building className="w-3 h-3" />}{en.mode}</span></td>
                    <td className="px-6 py-4"><span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${en.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : en.status === 'APPROVED' ? 'bg-green-100 text-green-700' : en.status === 'REJECTED' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}><Clock className="w-3 h-3" />{en.status}</span></td>
                    <td className="px-6 py-4 text-right whitespace-nowrap"><div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(en)} className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary rounded-lg transition-all border border-transparent hover:border-primary/20"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => deleteItem(en.id, `${en.firstName} ${en.lastName}`)} className="p-2 hover:bg-red-50 text-text-muted hover:text-red-500 rounded-lg transition-all border border-transparent hover:border-red-200"><Trash2 className="w-4 h-4" /></button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <EditModal isOpen={!!editItem} onClose={() => setEditItem(null)} title={`Enrollment Details — ${editItem?.firstName} ${editItem?.lastName}`} onSave={saveEdit} saving={saving}>
        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
          <div className="bg-light-bg rounded-2xl p-5 border border-card-border/50">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white shadow-xl flex-shrink-0 bg-white">
                {editItem?.studentImage ? (
                  <img src={editItem.studentImage} alt="Student" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-primary/20 bg-primary/5">
                    <UserPlus className="w-8 h-8" />
                  </div>
                )}
              </div>
              <div className="py-1">
                <h4 className="text-lg font-bold text-text-dark leading-tight">{editItem?.firstName} {editItem?.lastName}</h4>
                <p className="text-sm text-text-muted mt-0.5">{editItem?.email}</p>
                <p className="text-xs font-bold text-primary mt-1 uppercase tracking-widest">{editItem?.phone || 'Phone Not Provided'}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-card-border/30">
              <div>
                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1">Qualification</p>
                <p className="text-xs font-bold text-text-dark">{editItem?.currentRole || 'Not Provided'}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1">Permanent Location</p>
                <p className="text-xs font-bold text-text-dark">{editItem?.location || 'Not Provided'}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Statement of Purpose</p>
            <div className="bg-white p-4 rounded-2xl border border-card-border italic text-sm text-text-dark leading-relaxed">
              {editItem?.motivation ? `"${editItem.motivation}"` : 'No statement of purpose provided.'}
            </div>
          </div>

          {editItem?.paymentScreenshot && (
            <div className="space-y-2">
              <p className="text-[10px] font-black text-text-muted uppercase tracking-widest ml-1">Payment Proof (Screenshot)</p>
              <div className="rounded-2xl overflow-hidden border border-card-border shadow-sm bg-white p-2">
                <img 
                  src={editItem.paymentScreenshot} 
                  alt="Payment Screenshot" 
                  className="w-full max-h-80 object-contain rounded-xl hover:scale-[1.02] transition-transform cursor-zoom-in"
                  onClick={() => window.open(editItem.paymentScreenshot, '_blank')}
                />
                <p className="text-center text-[10px] text-text-muted mt-3 font-bold uppercase tracking-widest">Click photo to view full resolution</p>
              </div>
            </div>
          )}

          <div className="pt-2">
            <ModalSelect label="Update Status" value={editStatus} onChange={setEditStatus} options={[{ value: "PENDING", label: "⏳ Pending" }, { value: "APPROVED", label: "✅ Approved" }, { value: "REJECTED", label: "❌ Rejected" }, { value: "COMPLETED", label: "🎓 Completed" }]} />
          </div>
        </div>
      </EditModal>
    </div>
  );
}
