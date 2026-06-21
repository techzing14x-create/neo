import { FormEvent, useState } from "react";
import { PanelShell, useAdminTable, SaveButton, IconBtn, Modal, AdminError } from "../ui";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import type { Project } from "@/context/AppContext";

export function ProjectsPanel() {
  const { rows, loading, err, save, remove } = useAdminTable<Project>("projects", "sort_order");
  const [editing, setEditing] = useState<Partial<Project> | null>(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing?.name || !editing.description) return;
    setSaving(true);
    await save({ name: editing.name, description: editing.description, image_url: editing.image_url || "", progress: Number(editing.progress) || 0, category: editing.category || "", sort_order: Number(editing.sort_order) || 0 }, editing.id);
    setSaving(false);
    setEditing(null);
  };

  return (
    <PanelShell title="Manage Projects" desc="Add, edit or remove featured projects.">
      {err && <AdminError message={err} />}
      <button onClick={() => setEditing({ name: "", description: "", image_url: "", progress: 0, category: "", sort_order: rows.length + 1 })} className="btn btn-primary btn-sm flex items-center gap-2 mb-5 mt-4">
        <Plus size={15} /> Add Project
      </button>
      {loading && <div className="flex justify-center py-10"><Loader2 className="animate-spin" style={{ color: "#3b82f6" }} /></div>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rows.map((p) => (
          <div key={p.id} className="card rounded-xl overflow-hidden">
            {p.image_url && <img src={p.image_url} alt={p.name} className="w-full h-32 object-cover" />}
            <div className="p-4">
              <h3 className="font-medium text-sm mb-1" style={{ color: "#e4e4e7" }}>{p.name}</h3>
              <p className="text-xs truncate-2" style={{ color: "#71717a" }}>{p.description}</p>
              <div className="progress-bar h-1.5 mt-3 mb-3"><div className="progress-fill" style={{ width: `${p.progress}%` }} /></div>
              <div className="flex justify-end gap-1">
                <IconBtn icon={Pencil} onClick={() => setEditing({ ...p })} />
                <IconBtn icon={Trash2} onClick={() => remove(p.id)} danger />
              </div>
            </div>
          </div>
        ))}
      </div>
      {editing && (
        <Modal onClose={() => setEditing(null)} title={editing.id ? "Edit Project" : "Add Project"}>
          <form onSubmit={submit} className="space-y-4">
            <input value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="Project name" className="field" required />
            <textarea value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} placeholder="Description" rows={3} className="field resize-none" required />
            <input value={editing.image_url || ""} onChange={(e) => setEditing({ ...editing, image_url: e.target.value })} placeholder="Image URL" className="field" />
            <div className="grid grid-cols-3 gap-3">
              <input type="number" min={0} max={100} value={editing.progress ?? 0} onChange={(e) => setEditing({ ...editing, progress: Number(e.target.value) })} placeholder="%" className="field" />
              <input value={editing.category || ""} onChange={(e) => setEditing({ ...editing, category: e.target.value })} placeholder="Category" className="field" />
              <input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} placeholder="Order" className="field" />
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
