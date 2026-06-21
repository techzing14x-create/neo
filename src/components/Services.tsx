import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATALOGUE } from "@/context/AppContext";
import { DI } from "@/components/DynamicIcon";

// Maps slug → CSS class + accent color
const CARD_STYLES: Record<string, { cls: string; accent: string; iconBg: string; tagColor: string }> = {
  "mail-services":       { cls: "svc-mail",       accent: "#c084fc", iconBg: "rgba(160,103,245,0.15)", tagColor: "#d8b4fe" },
  "ai-services":         { cls: "svc-ai",          accent: "#7bb3ff", iconBg: "rgba(79,142,247,0.15)",  tagColor: "#93c5fd" },
  "cyber-security":      { cls: "svc-security",    accent: "#22d3ee", iconBg: "rgba(34,211,238,0.12)",  tagColor: "#67e8f9" },
  "web-development":     { cls: "svc-webdev",      accent: "#fb923c", iconBg: "rgba(249,115,22,0.12)",  tagColor: "#fdba74" },
  "cloud-services":      { cls: "svc-cloud",       accent: "#38bdf8", iconBg: "rgba(14,165,233,0.12)",  tagColor: "#7dd3fc" },
  "automation-services": { cls: "svc-automation",  accent: "#34d399", iconBg: "rgba(16,185,129,0.12)", tagColor: "#6ee7b7" },
};

export function Services() {
  const navigate = useNavigate();

  return (
    <section id="services" className="section">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="section-label">What We Offer</p>
          <h2 className="section-title">Premium Services</h2>
          <p className="section-desc">
            A complete digital platform — AI tools, web development, cloud infrastructure, cyber security and more.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICE_CATALOGUE.map((svc, i) => {
            const style = CARD_STYLES[svc.slug] || { cls: "svc-others", accent: "#a067f5", iconBg: "rgba(160,103,245,0.12)", tagColor: "#c4a2ff" };
            return (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={`svc-card ${style.cls}`}
                onClick={() => navigate(`/services/${svc.slug}`)}
              >
                <div className="svc-card-inner">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: style.iconBg, border: `1px solid ${style.accent}30` }}
                  >
                    <DI name={svc.icon} size={22} style={{ color: style.accent } as any} />
                  </div>

                  {/* Title */}
                  <h3
                    className="text-base font-semibold mb-2"
                    style={{ color: "var(--text-primary)", letterSpacing: "-0.01em" }}
                  >
                    {svc.title}
                  </h3>

                  {/* Desc */}
                  <p
                    className="text-sm mb-5 truncate-2"
                    style={{ color: "var(--text-muted)", lineHeight: 1.65 }}
                  >
                    {svc.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {svc.subcategories.slice(0, 3).map((sub) => (
                      <span
                        key={sub.id}
                        className="badge"
                        style={{
                          fontSize: "0.68rem",
                          background: `${style.accent}15`,
                          color: style.tagColor,
                          border: `1px solid ${style.accent}25`,
                        }}
                      >
                        {sub.label}
                      </span>
                    ))}
                    {svc.subcategories.length > 3 && (
                      <span className="badge badge-gray" style={{ fontSize: "0.68rem" }}>
                        +{svc.subcategories.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <div
                    className="flex items-center gap-1.5 text-xs font-semibold group-hover:gap-2.5 transition-all duration-200"
                    style={{ color: style.accent }}
                  >
                    View all services
                    <ArrowRight size={13} style={{ transition: "transform 0.2s" }} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
