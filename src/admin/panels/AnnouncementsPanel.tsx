import { FormEvent, useState } from "react";
import { PanelShell, useAdminTable, SaveButton, IconBtn, Modal, AdminError } from "../ui";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import type { Announcement } from "@/context/AppContext";

export function AnnouncementsPanel() {
  const { rows, loading, err, save, remove } = useAdminTable<Announcement>("announcements", "created_at");
  const [editing, setEditing] = useState<Partial<Announcement> | null>(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing?.title) return;
    setSaving(true);
    await save({ title: editing.title, body: editing.body || "", url: editing.url || "", active: editing.active ?? true }, editing.id);
    setSaving(false);
    setEditing(null);
  };

  return (
    <PanelShell title="Announcements" desc="Manage site-wide announcements and banners.">
      {err && <AdminError message={err} />}
      <button onClick={() => setEditing({ title: "", body: "", url: "", active: true })} className="btn btn-primary btn-sm flex items-center gap-2 mb-5 mt-4">
        <Plus size={15} /> Add Announcement
      </button>
      {loading && <div className="flex justify-center py-10"><Loader2 className="animate-spin" style={{ color: "#3b82f6" }} /></div>}
      <div className="space-y-2">
        {rows.map((a) => (
          <div key={a.id} className="card rounded-xl p-4 flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium" style={{ color: "#e4e4e7" }}>{a.title}</div>
              {a.body && <div className="text-xs" style={{ color: "#71717a" }}>{a.body}</div>}
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: a.active ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.05)", color: a.active ? "#4ade80" : "#52525b", border: `1px solid ${a.active ? "rgba(34,197,94,0.2)" : "#2a2a2a"}` }}>
              {a.active ? "Active" : "Hidden"}
            </span>
            <IconBtn icon={Pencil} onClick={() => setEditing({ ...a })} />
            <IconBtn icon={Trash2} onClick={() => remove(a.id)} danger />
          </div>
        ))}
      </div>
      {editing && (
        <Modal onClose={() => setEditing(null)} title={editing.id ? "Edit Announcement" : "Add Announcement"}>
          <form onSubmit={submit} className="space-y-4">
            <input value={editing.title || ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Title" className="field" required />
            <textarea value={editing.body || ""} onChange={(e) => setEditing({ ...editing, body: e.target.value })} placeholder="Body" rows={2} className="field resize-none" />
            <input value={editing.url || ""} onChange={(e) => setEditing({ ...editing, url: e.target.value })} placeholder="Link URL (optional)" className="field" />
            <label className="flex items-center gap-2 text-sm px-3 py-2.5 rounded-lg" style={{ background: "#161616", border: "1px solid #2a2a2a", color: "#a1a1aa" }}>
              <input type="checkbox" checked={editing.active ?? true} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active
            </label>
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
