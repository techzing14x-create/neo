import { useState, useMemo } from "react";
import { PanelShell, useAdminTable, AdminError } from "../ui";
import { ArrowUpDown, Trash2, Loader2, CheckCircle2, Clock, Search, X } from "lucide-react";
import type { UserRequest } from "@/context/AppContext";
import { db, isConfigured } from "@/lib/db";

const STATUS_STYLE: Record<string, { color: string; bg: string; border: string }> = {
  new:       { color: "#34d399", bg: "rgba(16,185,129,0.1)",    border: "rgba(16,185,129,0.2)"    },
  contacted: { color: "#7bb3ff", bg: "rgba(79,142,247,0.1)",   border: "rgba(79,142,247,0.2)"   },
  done:      { color: "#c084fc", bg: "rgba(160,103,245,0.1)",  border: "rgba(160,103,245,0.2)"  },
};

export function RequestsPanel() {
  const { rows, loading, err, reload } = useAdminTable<UserRequest>("user_requests", "created_at");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let r = filter === "all" ? rows : rows.filter((x) => x.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      r = r.filter((x) =>
        x.full_name?.toLowerCase().includes(q) ||
        x.email?.toLowerCase().includes(q) ||
        x.work_required?.toLowerCase().includes(q) ||
        x.contact_number?.toLowerCase().includes(q)
      );
    }
    return r;
  }, [rows, filter, search]);

  const cycleStatus = async (r: UserRequest) => {
    const order = ["new", "contacted", "done"];
    const next = order[(order.indexOf(r.status) + 1) % order.length];
    if (isConfigured) await db.from("user_requests").update({ status: next }).eq("id", r.id);
    reload();
  };

  const markDone = async (id: string) => {
    if (isConfigured) await db.from("user_requests").update({ status: "done" }).eq("id", id);
    reload();
  };

  const del = async (id: string) => {
    if (isConfigured) await db.from("user_requests").delete().eq("id", id);
    reload();
  };

  return (
    <PanelShell title="User Requests" desc="All form submissions. Search, filter and manage.">
      {err && <AdminError message={err} />}

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mt-4 mb-5">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, work…"
            className="field pl-9 pr-9"
            style={{ fontSize: "0.8125rem" }}
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2"
              style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
              <X size={13} />
            </button>
          )}
        </div>

        {/* Status filter */}
        <div className="flex gap-1.5 flex-wrap">
          {["all", "new", "contacted", "done"].map((f) => {
            const active = filter === f;
            const st = STATUS_STYLE[f as keyof typeof STATUS_STYLE];
            return (
              <button key={f} onClick={() => setFilter(f)}
                className="btn btn-sm capitalize"
                style={{
                  background: active ? (st?.bg || "rgba(79,142,247,0.1)") : "var(--surface-2)",
                  color: active ? (st?.color || "var(--blue-light)") : "var(--text-muted)",
                  border: `1px solid ${active ? (st?.border || "rgba(79,142,247,0.3)") : "var(--border)"}`,
                }}>
                {f}
                {f !== "all" && (
                  <span className="ml-1 text-xs opacity-60">
                    ({rows.filter((r) => r.status === f).length})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Count */}
      <div className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
        Showing {filtered.length} of {rows.length} request{rows.length !== 1 ? "s" : ""}
      </div>

      {loading && <div className="flex justify-center py-10"><Loader2 className="animate-spin" style={{ color: "var(--blue)" }} /></div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((r) => {
          const st = STATUS_STYLE[r.status] || STATUS_STYLE.new;
          return (
            <div key={r.id} className="card rounded-xl p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                    {r.full_name || "—"}
                  </h3>
                  <div className="text-xs mt-0.5" style={{ color: "var(--blue-light)" }}>{r.contact_number}</div>
                </div>
                <span className="text-xs flex items-center gap-1.5 shrink-0 px-2 py-0.5 rounded-full"
                  style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}>
                  {r.status}
                </span>
              </div>

              {r.email && (
                <div className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>{r.email}</div>
              )}

              <p className="text-xs leading-relaxed rounded-xl p-3 mb-3"
                style={{ background: "var(--surface-2)", color: "var(--text-secondary)", border: "1px solid var(--border)" }}>
                {r.work_required}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs flex items-center gap-1" style={{ color: "var(--text-disabled)" }}>
                  <Clock size={10} /> {new Date(r.created_at).toLocaleString()}
                </span>
                <div className="flex gap-1">
                  {r.status !== "done" && (
                    <button
                      onClick={() => markDone(r.id)}
                      className="btn btn-icon" title="Mark as done"
                      style={{ color: "#34d399", border: "1px solid var(--border)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(16,185,129,0.08)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                    >
                      <CheckCircle2 size={13} />
                    </button>
                  )}
                  <button
                    onClick={() => cycleStatus(r)}
                    className="btn btn-icon" title="Cycle status"
                    style={{ color: "var(--blue-light)", border: "1px solid var(--border)" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(79,142,247,0.08)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                  >
                    <ArrowUpDown size={13} />
                  </button>
                  <button
                    onClick={() => del(r.id)}
                    className="btn btn-icon"
                    style={{ color: "#f87171", border: "1px solid var(--border)" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.08)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && !loading && (
          <div className="md:col-span-2 text-center py-12 flex flex-col items-center gap-2" style={{ color: "var(--text-disabled)" }}>
            <CheckCircle2 size={28} style={{ color: "var(--border-bright)" }} />
            <span className="text-sm">
              {search ? "No results match your search." : "No requests yet."}
            </span>
          </div>
        )}
      </div>
    </PanelShell>
  );
}
