import { FormEvent, useEffect, useState } from "react";
import { PanelShell, SaveButton } from "../ui";
import { db, isConfigured } from "@/lib/db";
import type { ContactInfo } from "@/context/AppContext";
import { Loader2 } from "lucide-react";

export function ContactPanel() {
  const [data, setData] = useState<ContactInfo | null>(null);
  const [id, setId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isConfigured) {
      setData({ email: "techzing14x@gmail.com", instagram: "neotasker", telegram: "", linkedin: "", founder: "Amar Maurya" });
      return;
    }
    db.from("contact_info").select("*").limit(1).maybeSingle().then(({ data: d }) => {
      if (d) { setData(d as ContactInfo); setId((d as any).id); }
    });
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!data) return;
    setSaving(true);
    if (isConfigured && id) {
      await db.from("contact_info").update({ email: data.email, instagram: data.instagram, telegram: data.telegram, linkedin: data.linkedin, founder: data.founder, updated_at: new Date().toISOString() }).eq("id", id);
    }
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2200);
  };

  if (!data) return <div className="flex justify-center py-10"><Loader2 className="animate-spin" style={{ color: "#3b82f6" }} /></div>;

  const F = ({ label, value, onChange, placeholder }: { label: string; value?: string | null; onChange: (v: string) => void; placeholder?: string }) => (
    <div>
      <label className="field-label">{label}</label>
      <input value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="field" />
    </div>
  );

  return (
    <PanelShell title="Contact Information" desc="Update the contact details shown across the site.">
      <form onSubmit={submit} className="space-y-4 max-w-xl mt-4">
        <F label="Founder Name" value={data.founder} onChange={(v) => setData({ ...data, founder: v })} placeholder="Amar Maurya" />
        <F label="Email" value={data.email} onChange={(v) => setData({ ...data, email: v })} placeholder="techzing14x@gmail.com" />
        <F label="Instagram (username without @)" value={data.instagram} onChange={(v) => setData({ ...data, instagram: v })} placeholder="neotasker" />
        <F label="Telegram (username)" value={data.telegram} onChange={(v) => setData({ ...data, telegram: v })} placeholder="neotasker" />
        <F label="LinkedIn (username)" value={data.linkedin} onChange={(v) => setData({ ...data, linkedin: v })} placeholder="amar-maurya" />
        <div className="flex items-center gap-3 pt-2">
          <SaveButton loading={saving} label="Save Changes" />
          {saved && <span className="text-sm" style={{ color: "#4ade80" }}>✓ Saved</span>}
        </div>
      </form>
    </PanelShell>
  );
}
