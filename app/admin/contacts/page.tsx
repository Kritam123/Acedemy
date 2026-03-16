"use client";

import { useEffect, useState } from "react";
import { Search, Mail, Trash2, Loader2, Eye, MessageSquare, X } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { motion, AnimatePresence } from "framer-motion";

interface Contact { id: string; name: string; email: string; subject: string; message: string; createdAt: string; }

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [viewItem, setViewItem] = useState<Contact | null>(null);
  const { toast } = useToast();

  useEffect(() => { load(); }, []);

  async function load() {
    try { setLoading(true); const res = await fetch("/api/contacts"); setContacts(await res.json()); }
    catch { toast("Failed to load contacts", "error"); }
    finally { setLoading(false); }
  }

  async function deleteItem(id: string, name: string) {
    if (!confirm("Delete this message?")) return;
    try {
      const res = await fetch(`/api/contacts/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setContacts(prev => prev.filter(c => c.id !== id));
      toast(`Message from "${name}" deleted`, "success");
    } catch { toast("Failed to delete message", "error"); }
  }

  const filtered = contacts.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input type="text" placeholder="Search messages..." className="w-full pl-12 pr-4 py-3 rounded-2xl border border-card-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="bg-white border border-card-border rounded-3xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-text-muted gap-4"><Loader2 className="w-10 h-10 animate-spin text-primary" /><p className="font-bold text-sm tracking-widest uppercase">Loading Messages...</p></div>
        ) : contacts.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-text-muted gap-4"><MessageSquare className="w-10 h-10 text-primary/30" /><p className="font-bold text-sm tracking-widest uppercase">No Messages Yet</p><p className="text-xs text-text-muted">Contact messages will appear here.</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead><tr className="bg-light-bg/50 border-b border-card-border">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Sender</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Subject</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted">Date</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-text-muted text-right">Actions</th>
              </tr></thead>
              <tbody className="divide-y divide-card-border">
                {filtered.map((contact) => (
                  <tr key={contact.id} className="hover:bg-light-bg/30 transition-colors group">
                    <td className="px-6 py-4"><div><p className="text-sm font-bold">{contact.name}</p><div className="flex items-center gap-2 text-[10px] text-text-muted mt-1"><Mail className="w-3 h-3 text-primary" /> {contact.email}</div></div></td>
                    <td className="px-6 py-4"><p className="text-xs font-semibold text-text-dark">{contact.subject || 'No Subject'}</p><p className="text-[10px] text-text-muted line-clamp-1 italic mt-1">{contact.message}</p></td>
                    <td className="px-6 py-4 whitespace-nowrap"><p className="text-xs text-text-muted">{new Date(contact.createdAt).toLocaleDateString()}</p></td>
                    <td className="px-6 py-4 text-right whitespace-nowrap"><div className="flex items-center justify-end gap-2">
                      <button onClick={() => setViewItem(contact)} className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary rounded-lg transition-all border border-transparent hover:border-primary/20"><Eye className="w-4 h-4" /></button>
                      <button onClick={() => deleteItem(contact.id, contact.name)} className="p-2 hover:bg-red-50 text-text-muted hover:text-red-500 rounded-lg transition-all border border-transparent hover:border-red-200"><Trash2 className="w-4 h-4" /></button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* View Message Modal */}
      <AnimatePresence>
        {viewItem && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]" onClick={() => setViewItem(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ type: "spring", stiffness: 400, damping: 30 }} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-3xl shadow-2xl z-[101] overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b border-card-border">
                <h3 className="text-lg font-black font-[var(--font-heading)]">Message Details</h3>
                <button onClick={() => setViewItem(null)} className="p-2 hover:bg-light-bg rounded-xl transition-colors"><X className="w-5 h-5 text-text-muted" /></button>
              </div>
              <div className="p-6 space-y-4">
                <div className="bg-light-bg rounded-2xl p-4 border border-card-border/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">{viewItem.name.charAt(0)}</div>
                    <div><p className="text-sm font-bold">{viewItem.name}</p><p className="text-xs text-text-muted">{viewItem.email}</p></div>
                  </div>
                  <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">{new Date(viewItem.createdAt).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Subject</p>
                  <p className="text-sm font-semibold">{viewItem.subject || 'No Subject'}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Message</p>
                  <p className="text-sm text-text-muted leading-relaxed bg-light-bg rounded-2xl p-4 border border-card-border/50">{viewItem.message}</p>
                </div>
              </div>
              <div className="p-6 border-t border-card-border flex justify-end">
                <button onClick={() => setViewItem(null)} className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">Close</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
