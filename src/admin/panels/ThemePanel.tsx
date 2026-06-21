import { FormEvent, useEffect, useState } from "react";
import { PanelShell, SaveButton } from "../ui";
import { db, isConfigured } from "@/lib/db";

export function ThemePanel() {
  const [primary, setPrimary] = useState("#3b82f6");
  const [purple, setPurple] = useState("#8b5cf6");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    if (!isConfigured) return;
    db.from("theme_settings").select("*").limit(1).maybeSingle().then(({ data }) => {
      if (data) { setPrimary(data.primary_color); setPurple(data.accent_red); setId(data.id); }
    });
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--blue", primary);
    document.documentElement.style.setProperty("--purple", purple);
  }, [primary, purple]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    if (isConfigured) {
      const payload = { primary_color: primary, accent_red: purple, updated_at: new Date().toISOString() };
      if (id) await db.from("theme_settings").update(payload).eq("id", id);
      else { const { data } = await db.from("theme_settings").insert(payload).select().single(); if (data) setId((data as any).id); }
    }
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2200);
  };

  const Swatch = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
    <div className="card rounded-xl p-4 flex items-center gap-3">
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="w-10 h-10 rounded-lg border-0 bg-transparent cursor-pointer" />
      <div>
        <div className="text-xs uppercase tracking-wide mb-0.5" style={{ color: "#52525b" }}>{label}</div>
        <div className="text-sm font-mono" style={{ color: "#e4e4e7" }}>{value}</div>
      </div>
    </div>
  );

  return (
    <PanelShell title="Theme Settings" desc="Customize the accent colors. Changes preview live.">
      <form onSubmit={submit} className="space-y-5 mt-4 max-w-xl">
        <div className="grid grid-cols-2 gap-3">
          <Swatch label="Primary Blue" value={primary} onChange={setPrimary} />
          <Swatch label="Accent Purple" value={purple} onChange={setPurple} />
        </div>
        <div className="card rounded-xl p-5">
          <div className="text-xs mb-3" style={{ color: "#52525b" }}>PREVIEW</div>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-primary btn-sm">Primary Button</button>
            <button type="button" className="btn btn-ghost btn-sm">Ghost Button</button>
            <span className="text-gradient font-semibold">Gradient Text</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <SaveButton loading={saving} label="Save Theme" />
          {saved && <span className="text-sm" style={{ color: "#4ade80" }}>✓ Applied</span>}
        </div>
      </form>
    </PanelShell>
  );
}
