import { FormEvent, useEffect, useState } from "react";
import { PanelShell, SaveButton, AdminError } from "../ui";
import { db, isConfigured } from "@/lib/db";
import { Loader2 } from "lucide-react";

type SiteData = {
  id: string;
  company_name: string;
  tagline: string;
  hero_subtitle: string | null;
  meta_title: string | null;
  meta_description: string | null;
  meta_keywords: string | null;
  google_verification: string | null;
  footer_text: string | null;
  footer_copyright: string | null;
};

const DEFAULT: SiteData = {
  id: "", company_name: "NEOTASKER", tagline: "Advanced Multi-Tasking Platform",
  hero_subtitle: null, meta_title: "NEOTASKER TECHNOLOGIES",
  meta_description: "Advanced Multi-Tasking Platform built by Amar Maurya.",
  meta_keywords: "neotasker, AI, automation, cyber security, web development",
  google_verification: null, footer_text: "Advanced Multi-Tasking Platform",
  footer_copyright: "All rights reserved.",
};

export function SiteSettingsPanel() {
  const [data, setData] = useState<SiteData>(DEFAULT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!isConfigured) { setLoading(false); return; }
    db.from("site_settings").select("*").limit(1).maybeSingle().then(({ data: d, error }) => {
      if (error) setErr(error.message);
      if (d) setData(d as SiteData);
      setLoading(false);
    });
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault(); if (!isConfigured) return;
    setSaving(true); setErr(null);
    const payload = {
      company_name: data.company_name, tagline: data.tagline, hero_subtitle: data.hero_subtitle,
      meta_title: data.meta_title, meta_description: data.meta_description,
      meta_keywords: data.meta_keywords, google_verification: data.google_verification,
      footer_text: data.footer_text, footer_copyright: data.footer_copyright,
      updated_at: new Date().toISOString(),
    };
    const { error } = data.id
      ? await db.from("site_settings").update(payload).eq("id", data.id)
      : await db.from("site_settings").insert(payload);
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
        ? <textarea value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className="field resize-none" />
        : <input value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="field" />}
    </div>
  );

  return (
    <PanelShell title="Site Settings" desc="Edit company name, tagline, and hero content.">
      {err && <AdminError message={err} />}
      <form onSubmit={submit} className="space-y-5 mt-4 max-w-2xl">
        {/* Hero */}
        <div className="rounded-2xl p-5" style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
          <p className="text-xs font-semibold uppercase mb-4" style={{ color: "var(--text-muted)", letterSpacing: "0.08em" }}>Hero Section</p>
          <div className="space-y-4">
            <F label="Company Name" value={data.company_name} onChange={(v) => setData({ ...data, company_name: v })} placeholder="NEOTASKER" />
            <F label="Tagline" value={data.tagline} onChange={(v) => setData({ ...data, tagline: v })} placeholder="Advanced Multi-Tasking Platform" />
            <F label="Hero Subtitle" value={data.hero_subtitle} onChange={(v) => setData({ ...data, hero_subtitle: v })} placeholder="Building the future of work…" textarea />
          </div>
        </div>

        {/* SEO */}
        <div className="rounded-2xl p-5" style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
          <p className="text-xs font-semibold uppercase mb-4" style={{ color: "var(--text-muted)", letterSpacing: "0.08em" }}>SEO Management</p>
          <div className="space-y-4">
            <F label="Meta Title" value={data.meta_title} onChange={(v) => setData({ ...data, meta_title: v })} placeholder="NEOTASKER TECHNOLOGIES" />
            <F label="Meta Description" value={data.meta_description} onChange={(v) => setData({ ...data, meta_description: v })} placeholder="About the site…" textarea />
            <F label="Keywords (comma-separated)" value={data.meta_keywords} onChange={(v) => setData({ ...data, meta_keywords: v })} placeholder="neotasker, AI, automation…" />
            <F label="Google Verification Tag" value={data.google_verification} onChange={(v) => setData({ ...data, google_verification: v })} placeholder="google-site-verification=…" />
          </div>
        </div>

        {/* Footer */}
        <div className="rounded-2xl p-5" style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
          <p className="text-xs font-semibold uppercase mb-4" style={{ color: "var(--text-muted)", letterSpacing: "0.08em" }}>Footer</p>
          <div className="space-y-4">
            <F label="Footer Tagline" value={data.footer_text} onChange={(v) => setData({ ...data, footer_text: v })} placeholder="Advanced Multi-Tasking Platform" />
            <F label="Copyright Text" value={data.footer_copyright} onChange={(v) => setData({ ...data, footer_copyright: v })} placeholder="All rights reserved." />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <SaveButton loading={saving} label="Save Settings" />
          {saved && <span className="text-sm" style={{ color: "#34d399" }}>✓ Saved successfully</span>}
        </div>
      </form>
    </PanelShell>
  );
}
