import { Link, useNavigate } from "react-router-dom";
import { Mail, Instagram, Send, Linkedin } from "lucide-react";
import { useApp, SERVICE_CATALOGUE } from "@/context/AppContext";

function scrollToSection(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Footer() {
  const { contact } = useApp();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const SOCIALS = [
    { icon: Mail,      href: `mailto:${contact.email}`,                gradient: "linear-gradient(135deg,#4f8ef7,#a067f5)" },
    { icon: Instagram, href: `https://instagram.com/${contact.instagram}`, gradient: "linear-gradient(135deg,#a067f5,#ec4899)" },
    { icon: Send,      href: "#",                                       gradient: "linear-gradient(135deg,#4f8ef7,#22d3ee)" },
    { icon: Linkedin,  href: "#",                                       gradient: "linear-gradient(135deg,#2563eb,#4f8ef7)" },
  ];

  return (
    <footer style={{ background: "var(--surface-1)", borderTop: "1px solid var(--border)" }}>
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg,#4f8ef7,#a067f5)", boxShadow: "0 0 20px rgba(79,142,247,0.25)" }}>
                <span className="text-white font-black text-sm">N</span>
              </div>
              <div>
                <div className="font-black tracking-tight" style={{ color: "var(--text-primary)", fontSize: "0.9rem", letterSpacing: "-0.02em" }}>
                  NEOTASKER
                </div>
                <div className="text-xs" style={{ color: "var(--text-muted)", letterSpacing: "0.06em" }}>TECHNOLOGIES</div>
              </div>
            </div>
            <p className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>Advanced Multi-Tasking Platform</p>
            <p className="text-xs mb-5" style={{ color: "var(--text-disabled)" }}>
              Founded by{" "}
              <span style={{ color: "var(--blue-light)", fontWeight: 500 }}>Amar Maurya</span>
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ icon: Icon, href, gradient }, i) => (
                <a key={i} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform hover:scale-110"
                  style={{ background: gradient, boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}
                  aria-label="Social link">
                  <Icon size={14} style={{ color: "white" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-bold uppercase mb-5" style={{ color: "var(--text-muted)", letterSpacing: "0.1em" }}>Navigation</p>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#home" },
                { label: "Services", href: "#services" },
                { label: "Projects", href: "#projects" },
                { label: "Dashboard", href: "#dashboard" },
                { label: "About", href: "#about" },
                { label: "Contact", href: "#contact" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <button onClick={() => scrollToSection(href)}
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-bold uppercase mb-5" style={{ color: "var(--text-muted)", letterSpacing: "0.1em" }}>Services</p>
            <ul className="space-y-3">
              {SERVICE_CATALOGUE.map((svc) => (
                <li key={svc.slug}>
                  <Link to={`/services/${svc.slug}`}
                    className="text-sm hover:text-white transition-colors"
                    style={{ color: "var(--text-muted)", textDecoration: "none" }}>
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase mb-5" style={{ color: "var(--text-muted)", letterSpacing: "0.1em" }}>Contact</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: "linear-gradient(135deg,#4f8ef7,#a067f5)" }}>
                  <Mail size={11} style={{ color: "white" }} />
                </div>
                <a href={`mailto:${contact.email}`} className="text-sm"
                  style={{ color: "var(--text-secondary)", textDecoration: "none" }}>{contact.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: "linear-gradient(135deg,#a067f5,#ec4899)" }}>
                  <Instagram size={11} style={{ color: "white" }} />
                </div>
                <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer" className="text-sm"
                  style={{ color: "var(--text-secondary)", textDecoration: "none" }}>@{contact.instagram}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid var(--border)" }}>
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-md flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#4f8ef7,#a067f5)" }}>
              <span className="text-white font-black" style={{ fontSize: "0.55rem" }}>N</span>
            </div>
            <p className="text-xs" style={{ color: "var(--text-disabled)" }}>
              © {year} NEOTASKER TECHNOLOGIES. All rights reserved.
            </p>
          </div>
          <p className="text-xs" style={{ color: "var(--text-disabled)" }}>
            Founded by <span style={{ color: "var(--text-muted)" }}>Amar Maurya</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
