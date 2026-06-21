import { useState } from "react";
import {
  LayoutDashboard, Briefcase, FolderKanban, Inbox, Bell, Megaphone,
  LogOut, Phone, Palette, Menu, User, Settings, BookOpen, Image, Globe,
} from "lucide-react";
import { signOutAdmin } from "@/lib/admin";
import { OverviewPanel } from "./panels/OverviewPanel";
import { ServicesPanel } from "./panels/ServicesPanel";
import { ProjectsPanel } from "./panels/ProjectsPanel";
import { RequestsPanel } from "./panels/RequestsPanel";
import { NotificationsPanel } from "./panels/NotificationsPanel";
import { AnnouncementsPanel } from "./panels/AnnouncementsPanel";
import { ContactPanel } from "./panels/ContactPanel";
import { ThemePanel } from "./panels/ThemePanel";
import { FounderPanel } from "./panels/FounderPanel";
import { SiteSettingsPanel } from "./panels/SiteSettingsPanel";
import { BlogPanel } from "./panels/BlogPanel";

type Tab =
  | "overview" | "founder" | "site" | "services" | "projects"
  | "requests" | "notifications" | "announcements"
  | "contact" | "theme" | "blog";

type NavGroup = {
  label: string;
  items: { id: Tab; label: string; icon: any }[];
};

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { id: "overview",      label: "Dashboard",       icon: LayoutDashboard },
    ],
  },
  {
    label: "Content",
    items: [
      { id: "founder",       label: "Founder Info",    icon: User },
      { id: "site",          label: "Site Settings",   icon: Globe },
      { id: "services",      label: "Services",        icon: Briefcase },
      { id: "projects",      label: "Projects",        icon: FolderKanban },
      { id: "blog",          label: "Blog",            icon: BookOpen },
    ],
  },
  {
    label: "Operations",
    items: [
      { id: "requests",      label: "User Requests",   icon: Inbox },
      { id: "notifications", label: "Notifications",   icon: Bell },
      { id: "announcements", label: "Announcements",   icon: Megaphone },
    ],
  },
  {
    label: "Settings",
    items: [
      { id: "contact",       label: "Contact Info",    icon: Phone },
      { id: "theme",         label: "Theme",           icon: Palette },
    ],
  },
];

const ALL_TABS = NAV_GROUPS.flatMap((g) => g.items);

export function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("overview");
  const [mobileNav, setMobileNav] = useState(false);
  const logout = async () => { await signOutAdmin(); onLogout(); };
  const currentLabel = ALL_TABS.find((n) => n.id === tab)?.label || "";

  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg)" }}>
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 flex flex-col transition-transform duration-300 ${mobileNav ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        style={{ background: "var(--surface-1)", borderRight: "1px solid var(--border)" }}
      >
        {/* Logo */}
        <div className="p-5 flex items-center gap-3" style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#4f8ef7,#a067f5)" }}>
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <div>
            <div className="text-xs font-bold" style={{ color: "var(--text-primary)", letterSpacing: "-0.01em" }}>NEOTASKER</div>
            <div className="text-[10px]" style={{ color: "var(--text-muted)", letterSpacing: "0.03em" }}>Admin Panel</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 overflow-y-auto space-y-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-widest"
                style={{ color: "var(--text-disabled)" }}>{group.label}</div>
              {group.items.map((n) => {
                const active = tab === n.id;
                return (
                  <button
                    key={n.id}
                    onClick={() => { setTab(n.id); setMobileNav(false); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm mb-0.5"
                    style={{
                      color: active ? "var(--text-primary)" : "var(--text-muted)",
                      background: active ? "rgba(79,142,247,0.1)" : "transparent",
                      border: `1px solid ${active ? "rgba(79,142,247,0.22)" : "transparent"}`,
                      fontWeight: active ? 500 : 400,
                      cursor: "pointer",
                      transition: "background 0.15s, color 0.15s, border-color 0.15s",
                    }}
                    onMouseEnter={(e) => { if (!active) { const el = e.currentTarget; el.style.color = "var(--text-primary)"; el.style.background = "var(--surface-2)"; } }}
                    onMouseLeave={(e) => { if (!active) { const el = e.currentTarget; el.style.color = "var(--text-muted)"; el.style.background = "transparent"; } }}
                  >
                    <n.icon size={15} style={{ color: active ? "var(--blue-light)" : "inherit", flexShrink: 0 }} />
                    {n.label}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sign out */}
        <div className="p-3" style={{ borderTop: "1px solid var(--border)" }}>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm"
            style={{ color: "#f87171", background: "transparent", border: "none", cursor: "pointer", transition: "background 0.15s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.07)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile backdrop */}
      {mobileNav && (
        <div className="fixed inset-0 z-30 lg:hidden"
          style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
          onClick={() => setMobileNav(false)} />
      )}

      {/* Main */}
      <main className="flex-1 min-w-0 flex flex-col">
        <header
          className="sticky top-0 z-20 flex items-center justify-between px-5 py-3.5"
          style={{
            background: "var(--glass-strong-bg)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileNav((m) => !m)}
              className="lg:hidden p-1.5 rounded-lg"
              style={{ border: "1px solid var(--border)", color: "var(--text-muted)", background: "transparent", cursor: "pointer" }}
            >
              <Menu size={16} />
            </button>
            <h1 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>{currentLabel}</h1>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#34d399" }} />
            Live
          </div>
        </header>

        <div className="p-5 lg:p-6 flex-1">
          {tab === "overview"      && <OverviewPanel />}
          {tab === "founder"       && <FounderPanel />}
          {tab === "site"          && <SiteSettingsPanel />}
          {tab === "services"      && <ServicesPanel />}
          {tab === "projects"      && <ProjectsPanel />}
          {tab === "blog"          && <BlogPanel />}
          {tab === "requests"      && <RequestsPanel />}
          {tab === "notifications" && <NotificationsPanel />}
          {tab === "announcements" && <AnnouncementsPanel />}
          {tab === "contact"       && <ContactPanel />}
          {tab === "theme"         && <ThemePanel />}
        </div>
      </main>
    </div>
  );
}
