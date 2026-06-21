import { FormEvent, useState } from "react";
import { PanelShell, useAdminTable, SaveButton, IconBtn, Modal, AdminError } from "../ui";
import { DI as DynamicIcon } from "@/components/DynamicIcon";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import type { Service } from "@/context/AppContext";

const ICONS = ["Mail","ShieldCheck","Ticket","ListChecks","BrainCircuit","GraduationCap","BarChart3","FolderCog","Sparkles","Cpu","Zap","Rocket","Code2","Database","Cloud","Lock","Bot"];
const ACCENTS = ["orange","red","green"];

export function ServicesPanel() {
  const { rows, loading, err, save, remove } = useAdminTable<Service>("services", "sort_order");
  const [editing, setEditing] = useState<Partial<Service> | null>(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing?.title || !editing.description) return;
    setSaving(true);
    await save({ title: editing.title, description: editing.description, icon: editing.icon || "Sparkles", accent: editing.accent || "orange", sort_order: editing.sort_order || 0 }, editing.id);
    setSaving(false);
    setEditing(null);
  };

  return (
    <PanelShell title="Manage Services" desc="Add, edit or remove services shown on the website.">
      {err && <AdminError message={err} />}
      <button onClick={() => setEditing({ title: "", description: "", icon: "Sparkles", accent: "orange", sort_order: rows.length + 1 })} className="btn btn-primary btn-sm flex items-center gap-2 mb-5 mt-4">
        <Plus size={15} /> Add Service
      </button>
      {loading && <div className="flex justify-center py-10"><Loader2 className="animate-spin" style={{ color: "#3b82f6" }} /></div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rows.map((s) => (
          <div key={s.id} className="card rounded-xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)" }}>
              <DynamicIcon name={s.icon} size={16} style={{ color: "#60a5fa" }} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm" style={{ color: "#e4e4e7" }}>{s.title}</h3>
              <p className="text-xs mt-1 truncate-2" style={{ color: "#71717a" }}>{s.description}</p>
            </div>
            <div className="flex gap-1">
              <IconBtn icon={Pencil} onClick={() => setEditing({ ...s })} />
              <IconBtn icon={Trash2} onClick={() => remove(s.id)} danger />
            </div>
          </div>
        ))}
      </div>
      {editing && (
        <Modal onClose={() => setEditing(null)} title={editing.id ? "Edit Service" : "Add Service"}>
          <form onSubmit={submit} className="space-y-4">
            <input value={editing.title || ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Title" className="field" required />
            <textarea value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} placeholder="Description" rows={3} className="field resize-none" required />
            <div className="grid grid-cols-2 gap-3">
              <select value={editing.icon || "Sparkles"} onChange={(e) => setEditing({ ...editing, icon: e.target.value })} className="field">
                {ICONS.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
              <select value={editing.accent || "orange"} onChange={(e) => setEditing({ ...editing, accent: e.target.value as any })} className="field">
                {ACCENTS.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="btn btn-ghost btn-sm">Cancel</button>
              <SaveButton loading={saving} />
            </div>
          </form>
        </Modal>
      )}
    </PanelShell>
  );
}
