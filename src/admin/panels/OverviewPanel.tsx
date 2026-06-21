import { useEffect, useState } from "react";
import { BarChart3, Inbox, Briefcase, FolderKanban, Bell, Activity, TrendingUp } from "lucide-react";
import { db, isConfigured } from "@/lib/db";

function Count({ end, label, icon: Icon, color }: { end: number; label: string; icon: any; color: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1200, 1);
      setV(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end]);

  return (
    <div className="card rounded-xl p-5">
      <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: `${color}1a` }}>
        <Icon size={16} style={{ color }} />
      </div>
      <div className="text-2xl font-bold mb-1" style={{ color: "#f5f5f5", letterSpacing: "-0.03em" }}>{Math.round(v)}</div>
      <div className="text-xs uppercase tracking-wide" style={{ color: "#52525b" }}>{label}</div>
    </div>
  );
}

export function OverviewPanel() {
  const [stats, setStats] = useState({ services: 8, projects: 6, requests: 0, notifications: 2 });

  useEffect(() => {
    if (!isConfigured) return;
    (async () => {
      const [s, p, r, n] = await Promise.all([
        db.from("services").select("*", { count: "exact", head: true }),
        db.from("projects").select("*", { count: "exact", head: true }),
        db.from("user_requests").select("*", { count: "exact", head: true }),
        db.from("notifications").select("*", { count: "exact", head: true }),
      ]);
      setStats({ services: s.count ?? 8, projects: p.count ?? 6, requests: r.count ?? 0, notifications: n.count ?? 2 });
    })();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Count end={stats.services} label="Services" icon={Briefcase} color="#3b82f6" />
        <Count end={stats.projects} label="Projects" icon={FolderKanban} color="#8b5cf6" />
        <Count end={stats.requests} label="Requests" icon={Inbox} color="#22c55e" />
        <Count end={stats.notifications} label="Notifications" icon={Bell} color="#3b82f6" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4"><Activity size={15} style={{ color: "#3b82f6" }} /><h3 className="text-sm font-semibold" style={{ color: "#f5f5f5" }}>System Status</h3></div>
          <div className="space-y-2">
            {["API Gateway", "Database", "AI Models", "Edge Functions"].map((k) => (
              <div key={k} className="flex items-center justify-between rounded-xl px-4 py-2.5" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid #1c1c1c" }}>
                <span className="text-sm" style={{ color: "#a1a1aa" }}>{k}</span>
                <span className="text-xs flex items-center gap-2" style={{ color: "#4ade80" }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#22c55e" }} />Operational
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="card rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4"><TrendingUp size={15} style={{ color: "#22c55e" }} /><h3 className="text-sm font-semibold" style={{ color: "#f5f5f5" }}>Quick Stats</h3></div>
          <div className="grid grid-cols-2 gap-3">
            {[{ l: "Total Services", i: Briefcase }, { l: "Live Projects", i: FolderKanban }, { l: "Pending Requests", i: Inbox }, { l: "Analytics", i: BarChart3 }].map((a) => (
              <div key={a.l} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid #1c1c1c" }}>
                <a.i size={16} style={{ color: "#3b82f6" }} className="mb-2" />
                <div className="text-xs" style={{ color: "#71717a" }}>{a.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
