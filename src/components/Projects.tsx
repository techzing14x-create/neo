import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { PROJECT_CATEGORIES, DASHBOARD_CATEGORIES } from "@/context/AppContext";
import { DI } from "@/components/DynamicIcon";

// Per-category card style
const PROJECT_STYLES = [
  { cls: "svc-ai",         accent: "#7bb3ff", iconBg: "rgba(79,142,247,0.15)"  },
  { cls: "svc-ai",         accent: "#c084fc", iconBg: "rgba(160,103,245,0.15)" },
  { cls: "svc-security",   accent: "#22d3ee", iconBg: "rgba(34,211,238,0.12)"  },
  { cls: "svc-projects",   accent: "#f472b6", iconBg: "rgba(219,39,119,0.12)"  },
  { cls: "svc-others",     accent: "#34d399", iconBg: "rgba(16,185,129,0.12)"  },
  { cls: "svc-others",     accent: "#a067f5", iconBg: "rgba(160,103,245,0.12)" },
];

const DASH_STYLES = [
  { cls: "svc-dashboard",  accent: "#818cf8", iconBg: "rgba(99,102,241,0.15)"  },
  { cls: "svc-dashboard",  accent: "#7bb3ff", iconBg: "rgba(79,142,247,0.15)"  },
  { cls: "svc-dashboard",  accent: "#c084fc", iconBg: "rgba(160,103,245,0.15)" },
  { cls: "svc-ai",         accent: "#34d399", iconBg: "rgba(16,185,129,0.12)"  },
  { cls: "svc-automation", accent: "#22d3ee", iconBg: "rgba(34,211,238,0.12)"  },
  { cls: "svc-others",     accent: "#a067f5", iconBg: "rgba(160,103,245,0.12)" },
];

function CategoryGrid({
  items,
  title,
  label,
  styles,
  onSelect,
}: {
  items: { id: string; label: string; icon: string }[];
  title: string;
  label: string;
  styles: { cls: string; accent: string; iconBg: string }[];
  onSelect: () => void;
}) {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <p className="section-label">{label}</p>
        <h2 className="section-title">{title}</h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {items.map((item, i) => {
          const s = styles[i] || styles[styles.length - 1];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`svc-card ${s.cls}`}
              onClick={onSelect}
            >
              <div
                className="svc-card-inner flex flex-col items-center text-center gap-3 py-5"
                style={{ padding: "1.25rem" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: s.iconBg, border: `1px solid ${s.accent}28` }}
                >
                  <DI name={item.icon} size={18} style={{ color: s.accent } as any} />
                </div>
                <span className="text-xs font-medium leading-tight" style={{ color: "var(--text-secondary)" }}>
                  {item.label}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const navigate = useNavigate();
  return (
    <section id="projects" className="section">
      <div className="container-site">
        <CategoryGrid
          items={PROJECT_CATEGORIES}
          title="Projects Portfolio"
          label="Our Work"
          styles={PROJECT_STYLES}
          onSelect={() => navigate("/services/projects")}
        />
      </div>
    </section>
  );
}

export function DashboardSection() {
  const navigate = useNavigate();
  return (
    <section id="dashboard" className="section-sm">
      <div className="container-site">
        <CategoryGrid
          items={DASHBOARD_CATEGORIES}
          title="Dashboard Solutions"
          label="Analytics & Control"
          styles={DASH_STYLES}
          onSelect={() => navigate("/services/dashboards")}
        />
      </div>
    </section>
  );
}
