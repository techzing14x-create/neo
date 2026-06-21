import { motion } from "framer-motion";
import { useState, FormEvent, useEffect } from "react";
import { Lock, Mail, Loader2, ShieldAlert, ArrowLeft } from "lucide-react";
import { signInAdmin } from "@/lib/admin";
import { Link } from "react-router-dom";

export function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { setError(null); }, [email, password]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try { await signInAdmin(email, password); onSuccess(); }
    catch (err: any) { setError(err?.message || "Invalid credentials"); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "var(--bg)" }}>
      <Link
        to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-sm"
        style={{ color: "var(--text-muted)", textDecoration: "none", transition: "color 0.15s" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
      >
        <ArrowLeft size={16} /> Back to site
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", damping: 22, stiffness: 200 }}
        className="w-full max-w-sm rounded-2xl p-8 card"
      >
        <div className="text-center mb-8">
          <div
            className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4"
            style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)" }}
          >
            <Lock size={20} style={{ color: "white" }} />
          </div>
          <h1 className="text-xl font-semibold mb-1" style={{ color: "var(--text-primary)" }}>Admin Access</h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>Neotasker Control Panel</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="field-label">Email</label>
            <div className="relative">
              <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
              <input
                type="email" required value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@neotasker.tech"
                className="field pl-9"
              />
            </div>
          </div>
          <div>
            <label className="field-label">Password</label>
            <div className="relative">
              <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
              <input
                type="password" required value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="field pl-9"
              />
            </div>
          </div>

          {error && (
            <div
              className="flex items-center gap-2 text-sm rounded-lg p-3"
              style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171" }}
            >
              <ShieldAlert size={14} /> {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn btn-primary w-full btn-lg gap-2">
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Lock size={14} />} Sign In
          </button>
        </form>

        <p className="text-center text-xs mt-5" style={{ color: "var(--text-disabled)" }}>
          Authorized personnel only.
        </p>
      </motion.div>
    </div>
  );
}
