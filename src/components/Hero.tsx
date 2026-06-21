import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { useTyping } from "@/hooks/useTyping";

const PHRASES = ["Multi-Tasking Platform", "AI-Powered Solutions", "Digital Innovation", "Automation Tools", "Future of Work"];

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Hero() {
  const typed = useTyping(PHRASES, 60, 2200);

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {/* Glow blobs */}
        <div className="glow-blob w-[700px] h-[700px] -top-[250px] -left-[100px]"
          style={{ background: "radial-gradient(circle, #4f8ef7 0%, #a067f5 60%, transparent 100%)", opacity: 0.12 }} />
        <div className="glow-blob w-[600px] h-[600px] top-[10%] right-[-150px]"
          style={{ background: "radial-gradient(circle, #22d3ee 0%, #4f8ef7 60%, transparent 100%)", opacity: 0.09 }} />
        <div className="glow-blob w-[400px] h-[400px] bottom-[10%] left-[30%]"
          style={{ background: "radial-gradient(circle, #a067f5 0%, #ec4899 60%, transparent 100%)", opacity: 0.07 }} />

        {/* Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: "linear-gradient(var(--hero-grid) 1px,transparent 1px),linear-gradient(90deg,var(--hero-grid) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }} />

        {/* Radial top fade */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 90% 70% at 50% -5%, rgba(79,142,247,0.11) 0%, transparent 65%)",
        }} />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40" style={{
          background: "linear-gradient(to top, var(--bg), transparent)",
        }} />
      </div>

      <div className="container-site relative z-10 flex flex-col items-center text-center">

        {/* Badge pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-10 cursor-default"
          style={{
            background: "rgba(79,142,247,0.08)",
            border: "1px solid rgba(79,142,247,0.22)",
            backdropFilter: "blur(8px)",
          }}
        >
          <Sparkles size={13} style={{ color: "var(--blue-light)" }} />
          <span className="text-xs font-semibold" style={{ color: "var(--blue-light)", letterSpacing: "0.06em" }}>
            PREMIUM TECHNOLOGY PLATFORM
          </span>
        </motion.div>

        {/* ── NEOTASKER — large colorful gradient ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h1 style={{ margin: 0, padding: 0, lineHeight: 0.92 }}>
            <span
              className="text-gradient"
              style={{
                fontSize: "clamp(4.5rem, 13vw, 9rem)",
                fontWeight: 800,
                letterSpacing: "-0.05em",
                display: "block",
              }}
            >
              NEOTASKER
            </span>
          </h1>
        </motion.div>

        {/* ── TECHNOLOGIES — smaller white ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
        >
          <p
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.6rem)",
              fontWeight: 300,
              letterSpacing: "0.45em",
              color: "var(--text-secondary)",
              margin: "0.4rem 0 0",
              textTransform: "uppercase",
            }}
          >
            TECHNOLOGIES
          </p>
        </motion.div>

        {/* ── AMAR MAURYA — large, glowing ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.36 }}
          className="mt-9 mb-2"
        >
          <div style={{ marginBottom: "0.3rem" }}>
            <span
              className="text-xs font-semibold uppercase"
              style={{ color: "var(--text-muted)", letterSpacing: "0.2em" }}
            >
              Founded by
            </span>
          </div>
          <div
            className="founder-glow"
            style={{ display: "inline-block" }}
          >
            <span
              className="text-gradient-founder"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.6rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1,
                display: "block",
              }}
            >
              AMAR MAURYA
            </span>
          </div>
        </motion.div>

        {/* Typed tagline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-7 flex items-center justify-center gap-2"
          style={{ minHeight: "2.2rem" }}
        >
          <span style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>Advanced </span>
          <span style={{ color: "var(--purple-light)", fontSize: "1.1rem", fontWeight: 600 }}>{typed}</span>
          <span
            className="inline-block w-0.5 h-6 rounded-full"
            style={{ background: "var(--purple)", animation: "pulse 1s ease-in-out infinite" }}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.62 }}
          className="mt-6 max-w-xl text-base leading-relaxed"
          style={{ color: "var(--text-muted)", lineHeight: 1.8 }}
        >
          Building the future of work through AI-driven automation, intelligent tools and scalable digital infrastructure — for businesses that demand excellence.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.74 }}
          className="mt-9 flex flex-col sm:flex-row items-center gap-3"
        >
          <button onClick={() => scrollTo("#services")} className="btn btn-primary btn-lg gap-2.5">
            Explore Services <ArrowRight size={17} />
          </button>
          <button onClick={() => scrollTo("#contact")} className="btn btn-ghost btn-lg">
            Contact Us
          </button>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl"
        >
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "20+", label: "Technologies" },
            { value: "30+", label: "Clients Served" },
            { value: "99%", label: "Uptime SLA" },
          ].map((s) => (
            <div key={s.label} className="text-center p-4 rounded-2xl"
              style={{ background: "var(--section-card-bg)", border: "1px solid var(--section-card-border)" }}>
              <div className="text-xl font-bold text-gradient" style={{ letterSpacing: "-0.03em" }}>{s.value}</div>
              <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ delay: 1.4 }}
          onClick={() => scrollTo("#services")}
          className="mt-14 flex flex-col items-center gap-1.5"
          style={{ background: "none", border: "none", cursor: "pointer", transition: "opacity 0.2s" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.75"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.45"; }}
        >
          <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.14em" }}>SCROLL</span>
          <ChevronDown size={16} style={{ color: "var(--text-muted)", animation: "bounce 1.6s ease-in-out infinite" }} />
        </motion.button>
      </div>
    </section>
  );
}
