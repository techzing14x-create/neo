import { FormEvent, useEffect, useState } from "react";
import { PanelShell, SaveButton, AdminError } from "../ui";
import { db, isConfigured } from "@/lib/db";
import { Loader2 } from "lucide-react";

type FounderData = {
  id: string;
  name: string;
  title: string;
  photo_url: string | null;
  bio: string | null;
  personal_story: string | null;
  social_instagram: string | null;
  social_linkedin: string | null;
  social_telegram: string | null;
  social_github: string | null;
};

const DEFAULT: FounderData = {
  id: "", name: "Amar Maurya", title: "Founder & CEO",
  photo_url: null, bio: "", personal_story: null,
  social_instagram: "neotasker", social_linkedin: null, social_telegram: null, social_github: null,
};

export function FounderPanel() {
  const [data, setData] = useState<FounderData>(DEFAULT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!isConfigured) { setLoading(false); return; }
    db.from("founder_info").select("*").limit(1).maybeSingle().then(({ data: d, error }) => {
      if (error) setErr(error.message);
      if (d) setData(d as FounderData);
      setLoading(false);
    });
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault(); if (!isConfigured) return;
    setSaving(true); setErr(null);
    const payload = {
      name: data.name, title: data.title, photo_url: data.photo_url,
      bio: data.bio, personal_story: data.personal_story,
      social_instagram: data.social_instagram, social_linkedin: data.social_linkedin,
      social_telegram: data.social_telegram, social_github: data.social_github,
      updated_at: new Date().toISOString(),
    };
    const { error } = data.id
      ? await db.from("founder_info").update(payload).eq("id", data.id)
      : await db.from("founder_info").insert(payload);
    if (error) setErr(error.message);
    else { setSaved(true); setTimeout(() => setSaved(false), 2500); }
    setSaving(false);
  };

  if (loading) return <div className="flex justify-center py-10"><Loader2 className="animate-spin" style={{ color: "var(--blue)" }} /></div>;

  const F = ({ label, value, onChange, placeholder, textarea }: {
    label: string; value?: string | null; onChange: (v: string) => void; placeholder?: string; textarea?: boolean;
  }) => (
    <div>
      <label className="field-label">{label}</label>
      {textarea
        ? <textarea value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={4} className="field resize-none" />
        : <input value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="field" />
      }
    </div>
  );

  return (
    <PanelShell title="Founder Information" desc="Edit founder details shown on the website.">
      {err && <AdminError message={err} />}
      <form onSubmit={submit} className="space-y-5 mt-4 max-w-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <F label="Founder Name" value={data.name} onChange={(v) => setData({ ...data, name: v })} placeholder="Amar Maurya" />
          <F label="Title / Role" value={data.title} onChange={(v) => setData({ ...data, title: v })} placeholder="Founder & CEO" />
        </div>
        <F label="Photo URL" value={data.photo_url} onChange={(v) => setData({ ...data, photo_url: v })} placeholder="https://…/photo.jpg" />
        <F label="About / Bio" value={data.bio} onChange={(v) => setData({ ...data, bio: v })} placeholder="About the founder…" textarea />
        <F label="Personal Story" value={data.personal_story} onChange={(v) => setData({ ...data, personal_story: v })} placeholder="The founder's journey…" textarea />

        <div className="rounded-2xl p-5" style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
          <p className="text-xs font-semibold uppercase mb-4" style={{ color: "var(--text-muted)", letterSpacing: "0.08em" }}>Social Media Links</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <F label="Instagram (username)" value={data.social_instagram} onChange={(v) => setData({ ...data, social_instagram: v })} placeholder="neotasker" />
            <F label="LinkedIn (username)" value={data.social_linkedin} onChange={(v) => setData({ ...data, social_linkedin: v })} placeholder="amar-maurya" />
            <F label="Telegram (username)" value={data.social_telegram} onChange={(v) => setData({ ...data, social_telegram: v })} placeholder="neotasker" />
            <F label="GitHub (username)" value={data.social_github} onChange={(v) => setData({ ...data, social_github: v })} placeholder="amarmaurya" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <SaveButton loading={saving} label="Save Founder Info" />
          {saved && <span className="text-sm" style={{ color: "#34d399" }}>✓ Saved successfully</span>}
        </div>
      </form>
    </PanelShell>
  );
}
