import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X, ArrowRight, ChevronRight } from "lucide-react";
import { useState } from "react";
import { SERVICE_CATALOGUE, PROJECT_CATEGORIES, DASHBOARD_CATEGORIES } from "@/context/AppContext";
import { DI } from "@/components/DynamicIcon";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const PAGE_STYLES: Record<string, {
  cls: string; accent: string; iconBg: string;
  titleGradient: string; subCls: string;
}> = {
  "mail-services":       { cls: "svc-mail",       accent: "#c084fc", iconBg: "rgba(160,103,245,0.15)", titleGradient: "linear-gradient(135deg,#a067f5,#ec4899)",      subCls: "svc-mail" },
  "ai-services":         { cls: "svc-ai",          accent: "#7bb3ff", iconBg: "rgba(79,142,247,0.15)",  titleGradient: "linear-gradient(135deg,#4f8ef7,#a067f5,#22d3ee)", subCls: "svc-ai" },
  "cyber-security":      { cls: "svc-security",    accent: "#22d3ee", iconBg: "rgba(34,211,238,0.12)",  titleGradient: "linear-gradient(135deg,#1e3a8a,#4f8ef7,#22d3ee)", subCls: "svc-security" },
  "web-development":     { cls: "svc-webdev",      accent: "#fb923c", iconBg: "rgba(249,115,22,0.12)",  titleGradient: "linear-gradient(135deg,#f97316,#a067f5)",          subCls: "svc-webdev" },
  "cloud-services":      { cls: "svc-cloud",       accent: "#38bdf8", iconBg: "rgba(14,165,233,0.12)",  titleGradient: "linear-gradient(135deg,#0ea5e9,#22d3ee)",          subCls: "svc-cloud" },
  "automation-services": { cls: "svc-automation",  accent: "#34d399", iconBg: "rgba(16,185,129,0.12)", titleGradient: "linear-gradient(135deg,#10b981,#22d3ee)",          subCls: "svc-automation" },
  "projects":            { cls: "svc-projects",    accent: "#f472b6", iconBg: "rgba(219,39,119,0.12)",  titleGradient: "linear-gradient(135deg,#db2777,#a067f5)",          subCls: "svc-projects" },
  "dashboards":          { cls: "svc-dashboard",   accent: "#818cf8", iconBg: "rgba(99,102,241,0.15)",  titleGradient: "linear-gradient(135deg,#2563eb,#7c3aed)",          subCls: "svc-dashboard" },
};

type SubItem = { id: string; label: string; icon: string };

function RequestModal({ open, onClose, workName }: { open: boolean; onClose: () => void; workName: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[800] flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(10px)" }}
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 20 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            className="relative w-full max-w-lg rounded-2xl p-7 max-h-[92vh] overflow-y-auto"
            style={{
              background: "var(--modal-bg)",
              border: "1px solid var(--border-light)",
              boxShadow: "0 0 0 1px rgba(79,142,247,0.12), 0 30px 90px rgba(0,0,0,0.6)",
            }}
          >
            {/* Top accent */}
            <div className="absolute top-0 left-12 right-12 h-px"
              style={{ background: "linear-gradient(90deg,transparent,rgba(79,142,247,0.5),rgba(160,103,245,0.5),transparent)" }} />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--text-muted)", cursor: "pointer" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              <X size={14} />
            </button>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-1.5" style={{ color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                Request Service
              </h3>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                Fill in the form and we'll get back to you within 24 hours.
              </p>
            </div>

            <ServiceRequestForm workName={workName} onSuccess={() => setTimeout(onClose, 2600)} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SubcategoryCard({ item, svcStyle, onClick }: {
  item: SubItem;
  svcStyle: { cls: string; accent: string; iconBg: string; subCls: string };
  onClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`svc-card ${svcStyle.subCls}`}
      onClick={onClick}
      style={{ cursor: "pointer" }}
    >
      <div className="svc-card-inner flex items-center gap-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: svcStyle.iconBg, border: `1px solid ${svcStyle.accent}28` }}
        >
          <DI name={item.icon} size={17} style={{ color: svcStyle.accent } as any} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{item.label}</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Click to request</div>
        </div>
        <ChevronRight size={15} style={{ color: "var(--border-bright)", flexShrink: 0 }} />
      </div>
    </motion.div>
  );
}

export function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [modalWork, setModalWork] = useState<string | null>(null);

  const svc = SERVICE_CATALOGUE.find((s) => s.slug === slug);
  let title = "", tagline = "", description = "";
  let items: SubItem[] = [];

  if (svc) {
    title = svc.title; tagline = svc.tagline;
    description = svc.description; items = svc.subcategories;
  } else if (slug === "projects") {
    title = "Projects"; tagline = "Our work portfolio";
    description = "Explore the diverse range of projects we have built across web, AI, security and more.";
    items = PROJECT_CATEGORIES;
  } else if (slug === "dashboards") {
    title = "Dashboard Solutions"; tagline = "Analytics & control interfaces";
    description = "Custom dashboard solutions for administration, analytics, project management and teams.";
    items = DASHBOARD_CATEGORIES;
  } else {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: "var(--bg)" }}>
        <div className="text-center">
          <div className="text-6xl font-bold text-gradient mb-4">404</div>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>Service not found</p>
          <Link to="/" className="btn btn-primary">Go Home</Link>
        </div>
      </div>
    );
  }

  const ps = PAGE_STYLES[slug || ""] || PAGE_STYLES["projects"];

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="glow-blob w-[500px] h-[500px] -top-[220px] left-[15%]"
          style={{ background: "#4f8ef7", opacity: 0.07 }} />
        <div className="container-site relative z-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm mb-8 group"
            style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: 0, transition: "color 0.15s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" /> Back
          </button>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
              style={{ background: ps.iconBg, border: `1px solid ${ps.accent}30` }}
            >
              {svc
                ? <DI name={svc.icon} size={24} style={{ color: ps.accent } as any} />
                : <DI name="Layers" size={24} style={{ color: ps.accent } as any} />
              }
            </div>

            <div className="text-xs font-bold uppercase mb-2"
              style={{ color: ps.accent, letterSpacing: "0.1em" }}>{tagline}</div>

            <h1
              className="text-4xl font-bold mb-3"
              style={{
                background: ps.titleGradient,
                WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
                letterSpacing: "-0.03em",
              }}
            >
              {title}
            </h1>
            <p className="text-base max-w-xl" style={{ color: "var(--text-secondary)", lineHeight: 1.75 }}>
              {description}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="divider-gradient" />

      {/* Subcategories */}
      <section className="py-14">
        <div className="container-site">
          <p className="text-sm font-medium mb-6" style={{ color: "var(--text-muted)" }}>
            Select a service below to get started →
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item, i) => (
              <motion.div key={item.id} transition={{ delay: i * 0.05 }}>
                <SubcategoryCard
                  item={item}
                  svcStyle={ps}
                  onClick={() => setModalWork(`${title} — ${item.label}`)}
                />
              </motion.div>
            ))}
          </div>

          {/* Custom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-10 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{ background: "rgba(79,142,247,0.05)", border: "1px solid rgba(79,142,247,0.18)" }}
          >
            <div>
              <div className="text-sm font-semibold mb-0.5" style={{ color: "var(--text-primary)" }}>
                Not sure which option?
              </div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                Tell us what you need and we'll figure it out together.
              </div>
            </div>
            <button
              onClick={() => setModalWork(`${title} — Custom Request`)}
              className="btn btn-primary gap-2 shrink-0"
            >
              Custom Request <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />

      <RequestModal
        open={Boolean(modalWork)}
        onClose={() => setModalWork(null)}
        workName={modalWork || ""}
      />
    </div>
  );
}
