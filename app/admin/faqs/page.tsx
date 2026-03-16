"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Edit2, Trash2, HelpCircle, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import EditModal, { ModalInput, ModalTextarea } from "@/components/ui/edit-modal";

interface FAQItem { id: string; question: string; answer: string; category: string; }

export default function AdminFaqsPage() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editItem, setEditItem] = useState<FAQItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [editForm, setEditForm] = useState({ question: "", answer: "", category: "" });
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => { load(); }, []);

  async function load() {
    try { setLoading(true); const res = await fetch("/api/faqs"); setFaqs(await res.json()); }
    catch { toast("Failed to load FAQs", "error"); }
    finally { setLoading(false); }
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this FAQ?")) return;
    try {
      const res = await fetch(`/api/faqs/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setFaqs(prev => prev.filter(f => f.id !== id));
      toast("FAQ deleted successfully", "success");
    } catch { toast("Failed to delete FAQ", "error"); }
  }

  function openAdd() {
    setIsAdding(true);
    setEditForm({ question: "", answer: "", category: "" });
  }

  function openEdit(f: FAQItem) {
    setEditItem(f);
    setEditForm({ question: f.question, answer: f.answer, category: f.category });
  }

  async function save() {
    setSaving(true);
    try {
      const isNew = isAdding;
      const url = isNew ? "/api/faqs" : `/api/faqs/${editItem?.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, { 
        method, 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(editForm) 
      });
      
      if (!res.ok) throw new Error();
      const savedItem = await res.json();

      if (isNew) {
        setFaqs(prev => [savedItem, ...prev]);
        toast("FAQ added successfully", "success");
      } else {
        setFaqs(prev => prev.map(f => f.id === editItem?.id ? savedItem : f));
        toast("FAQ updated successfully", "success");
      }
      
      setEditItem(null);
      setIsAdding(false);
    } catch { toast(`Failed to ${isAdding ? 'add' : 'update'} FAQ`, "error"); }
    finally { setSaving(false); }
  }

  const filtered = faqs.filter(f => f.question.toLowerCase().includes(search.toLowerCase()) || f.answer.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input type="text" placeholder="Search FAQs..." className="w-full pl-12 pr-4 py-3 rounded-2xl border border-card-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-2xl font-bold transition-all hover:shadow-lg hover:shadow-primary/25 whitespace-nowrap"><Plus className="w-5 h-5" /> Add FAQ</button>
      </div>

      <div className="bg-white border border-card-border rounded-3xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-text-muted gap-4"><Loader2 className="w-10 h-10 animate-spin text-primary" /><p className="font-bold text-sm tracking-widest uppercase">Loading FAQs...</p></div>
        ) : (
          <div className="divide-y divide-card-border">
            {filtered.map((faq) => {
              const isExpanded = expandedId === faq.id;
              return (
                <div key={faq.id} className="group hover:bg-light-bg/30 transition-colors">
                  <div className="px-6 py-5 flex items-center justify-between gap-6 cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : faq.id)}>
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0"><HelpCircle className="w-5 h-5" /></div>
                      <div><p className="text-sm font-bold text-text-dark">{faq.question}</p><p className="text-[10px] text-text-muted uppercase font-bold mt-0.5">{faq.category}</p></div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary rounded-lg transition-all border border-transparent hover:border-primary/20 z-10" onClick={(e) => { e.stopPropagation(); openEdit(faq); }}><Edit2 className="w-4 h-4" /></button>
                      <button className="p-2 hover:bg-red-50 text-text-muted hover:text-red-500 rounded-lg transition-all border border-transparent hover:border-red-200 z-10" onClick={(e) => { e.stopPropagation(); deleteItem(faq.id); }}><Trash2 className="w-4 h-4" /></button>
                      <div className="w-8 h-8 flex items-center justify-center text-text-muted">{isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}</div>
                    </div>
                  </div>
                  {isExpanded && (
                    <div className="px-6 pb-6 pl-[4.5rem] animate-in slide-in-from-top-2 duration-300">
                      <div className="bg-light-bg rounded-2xl p-4 border border-card-border/50 text-sm text-text-muted leading-relaxed">{faq.answer}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <EditModal isOpen={!!editItem || isAdding} onClose={() => { setEditItem(null); setIsAdding(false); }} title={isAdding ? "Add FAQ" : "Edit FAQ"} onSave={save} saving={saving}>
        <ModalInput label="Question" value={editForm.question} onChange={v => setEditForm({ ...editForm, question: v })} />
        <ModalTextarea label="Answer" value={editForm.answer} onChange={v => setEditForm({ ...editForm, answer: v })} rows={4} />
        <ModalInput label="Category" value={editForm.category} onChange={v => setEditForm({ ...editForm, category: v })} />
      </EditModal>
    </div>
  );
}
