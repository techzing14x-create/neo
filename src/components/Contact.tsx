import { motion } from "framer-motion";
import { Mail, Instagram, Send, Linkedin, ArrowRight, MessageSquare } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";

export function ContactSection() {
  const { contact } = useApp();

  const socials = [
    { icon: Mail,      label: "Email",     value: contact.email,                          href: `mailto:${contact.email}`,                  gradient: "linear-gradient(135deg,#4f8ef7,#a067f5)" },
    { icon: Instagram, label: "Instagram", value: `@${contact.instagram}`,                href: `https://instagram.com/${contact.instagram}`, gradient: "linear-gradient(135deg,#a067f5,#ec4899)" },
    { icon: Send,      label: "Telegram",  value: contact.telegram ? `@${contact.telegram}` : "Coming Soon", href: "#",  gradient: "linear-gradient(135deg,#4f8ef7,#22d3ee)" },
    { icon: Linkedin,  label: "LinkedIn",  value: contact.linkedin || "Amar Maurya",      href: "#",                                         gradient: "linear-gradient(135deg,#2563eb,#4f8ef7)" },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="section-label">Get In Touch</p>
            <h2 className="section-title">Let's Work Together</h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: "var(--text-secondary)", maxWidth: "38ch", lineHeight: 1.8 }}>
              Ready to build something extraordinary? Reach out and we'll discuss how Neotasker Technologies can power your next project.
            </p>

            <div className="space-y-3">
              {socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4 p-4 rounded-xl card group"
                  style={{ textDecoration: "none" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(79,142,247,0.35)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: s.gradient, flexShrink: 0 }}>
                    <s.icon size={16} style={{ color: "white" }} />
                  </div>
                  <div>
                    <div className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>{s.label}</div>
                    <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{s.value}</div>
                  </div>
                  <ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: "var(--blue-light)" }} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div className="svc-card svc-ai" style={{ cursor: "default" }}>
              <div className="svc-card-inner">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(79,142,247,0.12)", border: "1px solid rgba(79,142,247,0.22)" }}>
                    <MessageSquare size={16} style={{ color: "var(--blue-light)" }} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>Quick Message</h3>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>We'll reply within 24 hours</p>
                  </div>
                </div>
                <ServiceRequestForm workName="General Inquiry" compact />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
