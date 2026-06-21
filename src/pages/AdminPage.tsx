import { useEffect, useState } from "react";
import { AdminLogin } from "@/admin/AdminLogin";
import { AdminDashboard } from "@/admin/AdminDashboard";
import { getSession } from "@/lib/admin";
import { Loader2 } from "lucide-react";

export function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [checking, setChecking] = useState(true);
  useEffect(() => { getSession().then((s) => { setSession(s); setChecking(false); }); }, []);
  if (checking) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-neon-orange" size={28} /></div>;
  return session ? <AdminDashboard onLogout={() => setSession(null)} /> : <AdminLogin onSuccess={() => setSession(true)} />;
}
