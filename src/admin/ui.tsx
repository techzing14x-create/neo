import { useEffect, useState, type ReactNode } from "react";
import { db, isConfigured } from "@/lib/db";

export function PanelShell({ title, desc, children }: { title: string; desc?: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-5">
        <h2 className="text-xl font-semibold" style={{ color: "#f5f5f5" }}>{title}</h2>
        {desc && <p className="text-sm mt-1" style={{ color: "#71717a" }}>{desc}</p>}
      </div>
      {children}
    </div>
  );
}

export function useAdminTable<T extends { id: string }>(table: string, orderCol = "created_at") {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const load = async () => {
    if (!isConfigured) { setLoading(false); return; }
    setLoading(true);
    setErr(null);
    const { data, error } = await db.from(table).select("*").order(orderCol, { ascending: false });
    if (error) { setErr(error.message); }
    else if (data) { setRows(data as T[]); }
    setLoading(false);
  };

  useEffect(() => {
    load();
    if (!isConfigured) return;
    const ch = db.channel(`admin-${table}`)
      .on("postgres_changes", { event: "*", schema: "public", table }, () => load())
      .subscribe();
    return () => { db.removeChannel(ch); };
  }, [table]);

  const save = async (payload: Record<string, unknown>, id?: string) => {
    if (!isConfigured) return { error: null };
    if (id) {
      const res = await db.from(table).update(payload).eq("id", id);
      if (res.error) console.error(`[admin] update ${table}:`, res.error.message);
      return res;
    }
    const res = await db.from(table).insert(payload);
    if (res.error) console.error(`[admin] insert ${table}:`, res.error.message);
    return res;
  };

  const remove = async (id: string) => {
    if (!isConfigured) return;
    const { error } = await db.from(table).delete().eq("id", id);
    if (error) console.error(`[admin] delete ${table}:`, error.message);
    load();
  };

  return { rows, loading, err, save, remove, reload: load };
}

export function SaveButton({ loading, label = "Save" }: { loading: boolean; label?: string }) {
  return (
    <button type="submit" disabled={loading} className="btn btn-primary btn-sm">
      {loading ? "Saving…" : label}
    </button>
  );
}

export function IconBtn({ icon: Icon, onClick, danger }: { icon: any; onClick: () => void; danger?: boolean }) {
  return (
    <button onClick={onClick} className="btn btn-icon"
      style={{ color: danger ? "#f87171" : "#60a5fa", border: "1px solid #2a2a2a" }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = danger ? "rgba(239,68,68,0.08)" : "rgba(59,130,246,0.08)"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
      <Icon size={14} />
    </button>
  );
}

export function Modal({ children, onClose, title }: { children: ReactNode; onClose: () => void; title: string }) {
  return (
    <div className="fixed inset-0 z-[8000] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }} />
      <div className="relative w-full max-w-lg rounded-2xl p-7 max-h-[90vh] overflow-y-auto" style={{ background: "#111", border: "1px solid #2a2a2a" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 btn btn-icon" style={{ border: "1px solid #2a2a2a", color: "#71717a" }}>×</button>
        <h3 className="text-lg font-semibold mb-5" style={{ color: "#f5f5f5" }}>{title}</h3>
        {children}
      </div>
    </div>
  );
}

export function AdminError({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 rounded-lg p-3 mb-4 text-sm" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171" }}>
      <span>⚠</span><span>{message}</span>
    </div>
  );
}
