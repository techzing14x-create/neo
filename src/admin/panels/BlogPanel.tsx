import { FormEvent, useState } from "react";
import { PanelShell, useAdminTable, SaveButton, IconBtn, Modal, AdminError } from "../ui";
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff } from "lucide-react";
import { Loader2 as Spin } from "lucide-react";

type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_url: string | null;
  published: boolean;
  created_at: string;
};

function slugify(s: string) {
  return s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export function BlogPanel() {
  const { rows, loading, err, save, remove } = useAdminTable<Post>("blog_posts", "created_at");
  const [editing, setEditing] = useState<Partial<Post> | null>(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing?.title) return;
    setSaving(true);
    await save({
      title: editing.title,
      slug: editing.slug || slugify(editing.title),
      excerpt: editing.excerpt || "",
      content: editing.content || "",
      cover_url: editing.cover_url || "",
      published: editing.published ?? false,
    }, editing.id);
    setSaving(false);
    setEditing(null);
  };

  return (
    <PanelShell title="Blog Management" desc="Create, edit and publish blog articles.">
      {err && <AdminError message={err} />}
      <button
        onClick={() => setEditing({ title: "", slug: "", excerpt: "", content: "", cover_url: "", published: false })}
        className="btn btn-primary btn-sm flex items-center gap-2 mb-5 mt-4"
      >
        <Plus size={15} /> New Post
      </button>

      {loading && <div className="flex justify-center py-10"><Spin className="animate-spin" style={{ color: "var(--blue)" }} /></div>}

      <div className="space-y-3">
        {rows.map((p) => (
          <div key={p.id} className="card rounded-xl p-4 flex items-center gap-4">
            {p.cover_url && (
              <img src={p.cover_url} alt={p.title} className="w-14 h-14 object-cover rounded-lg shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{p.title}</div>
              {p.excerpt && <div className="text-xs mt-0.5 truncate" style={{ color: "var(--text-muted)" }}>{p.excerpt}</div>}
              <div className="text-xs mt-1" style={{ color: "var(--text-disabled)" }}>
                /{p.slug} · {new Date(p.created_at).toLocaleDateString()}
              </div>
            </div>
            <span
              className="text-xs px-2 py-0.5 rounded-full shrink-0"
              style={{
                background: p.published ? "rgba(16,185,129,0.1)" : "rgba(255,255,255,0.05)",
                color: p.published ? "#34d399" : "var(--text-disabled)",
                border: `1px solid ${p.published ? "rgba(16,185,129,0.2)" : "var(--border)"}`,
              }}
            >
              {p.published ? "Published" : "Draft"}
            </span>
            <IconBtn icon={Pencil} onClick={() => setEditing({ ...p })} />
            <IconBtn icon={Trash2} onClick={() => remove(p.id)} danger />
          </div>
        ))}
        {rows.length === 0 && !loading && (
          <div className="text-center py-10 text-sm" style={{ color: "var(--text-muted)" }}>No posts yet.</div>
        )}
      </div>

      {editing && (
        <Modal onClose={() => setEditing(null)} title={editing.id ? "Edit Post" : "New Blog Post"}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="field-label">Title *</label>
              <input
                value={editing.title || ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: slugify(e.target.value) })}
                placeholder="Post title"
                className="field"
                required
              />
            </div>
            <div>
              <label className="field-label">Slug</label>
              <input
                value={editing.slug || ""}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="post-slug"
                className="field"
              />
            </div>
            <div>
              <label className="field-label">Cover Image URL</label>
              <input value={editing.cover_url || ""} onChange={(e) => setEditing({ ...editing, cover_url: e.target.value })} placeholder="https://…" className="field" />
            </div>
            <div>
              <label className="field-label">Excerpt</label>
              <textarea value={editing.excerpt || ""} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} rows={2} className="field resize-none" placeholder="Short summary…" />
            </div>
            <div>
              <label className="field-label">Content</label>
              <textarea value={editing.content || ""} onChange={(e) => setEditing({ ...editing, content: e.target.value })} rows={6} className="field resize-none" placeholder="Full article content…" />
            </div>
            <label className="flex items-center gap-2 text-sm px-3 py-2.5 rounded-lg" style={{ background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}>
              <input type="checkbox" checked={editing.published ?? false} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} />
              Publish immediately
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="btn btn-ghost btn-sm">Cancel</button>
              <SaveButton loading={saving} label={editing.id ? "Update Post" : "Create Post"} />
            </div>
          </form>
        </Modal>
      )}
    </PanelShell>
  );
}
