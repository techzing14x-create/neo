import { motion } from "framer-motion";
import { BrainCircuit, ShieldCheck, Code2, Cloud, Star } from "lucide-react";
import { useCountUp } from "@/hooks";
import { useRef, useState, useEffect } from "react";

const SKILLS = [
  { icon: BrainCircuit, label: "AI & Automation",  desc: "Intelligent systems that automate complex workflows at scale.", cls: "svc-ai",         accent: "#7bb3ff", iconBg: "rgba(79,142,247,0.12)"  },
  { icon: ShieldCheck,  label: "Cyber Security",   desc: "Protecting digital assets with advanced security protocols.",   cls: "svc-security",   accent: "#22d3ee", iconBg: "rgba(34,211,238,0.1)"   },
  { icon: Code2,        label: "Web Development",  desc: "Crafting high-performance web applications with modern stacks.",cls: "svc-webdev",     accent: "#fb923c", iconBg: "rgba(249,115,22,0.1)"   },
  { icon: Cloud,        label: "Cloud Solutions",  desc: "Resilient cloud architectures for global-scale deployments.",   cls: "svc-cloud",      accent: "#38bdf8", iconBg: "rgba(14,165,233,0.1)"   },
];

const TIMELINE = [
  { year: "2021", title: "Started Building",   desc: "Began developing personal projects in web development and automation." },
  { year: "2022", title: "Explored AI & Security", desc: "Deep-dived into artificial intelligence, ML and cyber security." },
  { year: "2023", title: "First Clients",       desc: "Delivered professional projects and solutions for early clients." },
  { year: "2024", title: "Founded Neotasker",   desc: "Officially launched NEOTASKER TECHNOLOGIES as a digital services platform." },
  { year: "2025", title: "Scaling Up",          desc: "Expanding globally with an advanced multi-tasking technology platform." },
];

function StatCounter({ value, suffix = "", label, accent }: { value: number; suffix?: string; label: string; accent: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const count = useCountUp(value, 1600, started);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center p-5 rounded-2xl svc-card svc-ai" style={{ cursor: "default" }}>
      <div className="svc-card-inner py-5">
        <div className="font-bold text-gradient" style={{ fontSize: "2.2rem", letterSpacing: "-0.04em", lineHeight: 1 }}>
          {Math.round(count)}{suffix}
        </div>
        <div className="text-xs mt-2 font-medium" style={{ color: "var(--text-secondary)", letterSpacing: "0.04em" }}>{label}</div>
      </div>
    </div>
  );
}

export function AboutFounder() {
  return (
    <section id="about" className="section">
      <div className="container-site">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <p className="section-label">About the Founder</p>
          <h2 className="section-title">Meet Amar Maurya</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Profile column */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}
            className="lg:col-span-2 flex flex-col gap-5">
            {/* Profile card */}
            <div className="svc-card svc-ai" style={{ cursor: "default" }}>
              <div className="svc-card-inner">
                {/* Avatar */}
                <div className="relative h-52 flex items-center justify-center mb-5 rounded-2xl overflow-hidden"
                  style={{ background: "linear-gradient(135deg,rgba(79,142,247,0.1),rgba(160,103,245,0.1))" }}>
                  <div className="w-28 h-28 rounded-full flex items-center justify-center font-black text-3xl"
                    style={{ background: "linear-gradient(135deg,#4f8ef7,#a067f5)", color: "white", letterSpacing: "-0.03em", boxShadow: "0 0 40px rgba(79,142,247,0.3)" }}>
                    AM
                  </div>
                  {/* Floating stars */}
                  {[...Array(3)].map((_, i) => (
                    <Star key={i} size={10} className="absolute"
                      style={{
                        color: i === 0 ? "#7bb3ff" : i === 1 ? "#c084fc" : "#34d399",
                        top: `${15 + i * 25}%`, right: `${8 + i * 5}%`,
                        opacity: 0.7, animation: `float ${3 + i}s ease-in-out infinite`,
                        animationDelay: `${i * 0.8}s`,
                      }} />
                  ))}
                  <div className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, var(--card-bg) 0%, transparent 55%)" }} />
                </div>

                <div className="font-bold text-xl mb-0.5" style={{ color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                  Amar Maurya
                </div>
                <div className="text-sm mb-4" style={{ color: "var(--blue-light)", fontWeight: 500 }}>
                  Founder & CEO — NEOTASKER TECHNOLOGIES
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
                  Passionate about AI, Automation, Cyber Security and Digital Innovation, Amar aims to build advanced solutions that simplify modern work and empower businesses worldwide.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <StatCounter value={50} suffix="+" label="Projects" accent="#7bb3ff" />
              <StatCounter value={20} suffix="+" label="Technologies" accent="#c084fc" />
              <StatCounter value={30} suffix="+" label="Clients" accent="#34d399" />
            </div>
          </motion.div>

          {/* Right column */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            {/* Skills */}
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.1 }}>
              <h3 className="text-sm font-semibold mb-4 uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Core Expertise</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SKILLS.map((sk, i) => (
                  <motion.div key={sk.label}
                    initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09 }}
                    className={`svc-card ${sk.cls}`} style={{ cursor: "default" }}>
                    <div className="svc-card-inner flex items-start gap-3 py-4">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: sk.iconBg, border: `1px solid ${sk.accent}25` }}>
                        <sk.icon size={16} style={{ color: sk.accent }} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold mb-0.5" style={{ color: "var(--text-primary)" }}>{sk.label}</div>
                        <div className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{sk.desc}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.2 }}>
              <h3 className="text-sm font-semibold mb-5 uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Founder Journey</h3>
              <div className="relative pl-7">
                <div className="timeline-line absolute left-[4px] top-2 bottom-2" />
                <div className="flex flex-col gap-5">
                  {TIMELINE.map((item, i) => (
                    <motion.div key={item.year}
                      initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      className="relative">
                      <div className="timeline-dot absolute -left-[20px] top-1.5" />
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-bold shrink-0 mt-0.5 font-mono" style={{ color: "var(--blue-light)" }}>{item.year}</span>
                        <div>
                          <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{item.title}</div>
                          <div className="text-xs mt-0.5 leading-relaxed" style={{ color: "var(--text-secondary)" }}>{item.desc}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
