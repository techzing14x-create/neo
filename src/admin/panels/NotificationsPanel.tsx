import { FormEvent, useState } from "react";
import { PanelShell, useAdminTable, SaveButton, IconBtn, Modal, AdminError } from "../ui";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import type { Notification } from "@/context/AppContext";

export function NotificationsPanel() {
  const { rows, loading, err, save, remove } = useAdminTable<Notification>("notifications", "created_at");
  const [editing, setEditing] = useState<Partial<Notification> | null>(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing?.title) return;
    setSaving(true);
    await save({ title: editing.title, body: editing.body || "", kind: editing.kind || "info", active: editing.active ?? true }, editing.id);
    setSaving(false);
    setEditing(null);
  };

  return (
    <PanelShell title="Notifications" desc="Manage notifications displayed in the dashboard widget.">
      {err && <AdminError message={err} />}
      <button onClick={() => setEditing({ title: "", body: "", kind: "info", active: true })} className="btn btn-primary btn-sm flex items-center gap-2 mb-5 mt-4">
        <Plus size={15} /> Add Notification
      </button>
      {loading && <div className="flex justify-center py-10"><Loader2 className="animate-spin" style={{ color: "#3b82f6" }} /></div>}
      <div className="space-y-2">
        {rows.map((n) => (
          <div key={n.id} className="card rounded-xl p-4 flex items-center gap-4">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: n.kind === "success" ? "#22c55e" : n.kind === "warning" ? "#f59e0b" : "#3b82f6" }} />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium" style={{ color: "#e4e4e7" }}>{n.title}</div>
              {n.body && <div className="text-xs" style={{ color: "#71717a" }}>{n.body}</div>}
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: n.active ? "rgba(34,197,94,0.1)" : "rgba(255,255,255,0.05)", color: n.active ? "#4ade80" : "#52525b", border: `1px solid ${n.active ? "rgba(34,197,94,0.2)" : "#2a2a2a"}` }}>
              {n.active ? "Active" : "Hidden"}
            </span>
            <IconBtn icon={Pencil} onClick={() => setEditing({ ...n })} />
            <IconBtn icon={Trash2} onClick={() => remove(n.id)} danger />
          </div>
        ))}
      </div>
      {editing && (
        <Modal onClose={() => setEditing(null)} title={editing.id ? "Edit Notification" : "Add Notification"}>
          <form onSubmit={submit} className="space-y-4">
            <input value={editing.title || ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Title" className="field" required />
            <textarea value={editing.body || ""} onChange={(e) => setEditing({ ...editing, body: e.target.value })} placeholder="Body" rows={2} className="field resize-none" />
            <div className="grid grid-cols-2 gap-3">
              <select value={editing.kind || "info"} onChange={(e) => setEditing({ ...editing, kind: e.target.value })} className="field">
                {["info","success","warning"].map((k) => <option key={k}>{k}</option>)}
              </select>
              <label className="flex items-center gap-2 text-sm px-3 rounded-lg" style={{ background: "#161616", border: "1px solid #2a2a2a", color: "#a1a1aa" }}>
                <input type="checkbox" checked={editing.active ?? true} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active
              </label>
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
