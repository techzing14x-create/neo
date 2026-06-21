import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { db, isConfigured } from "@/lib/db";

// ─── Service catalogue (static, always available) ────────────
export type SubCategory = { id: string; label: string; icon: string };
export type ServiceCategory = {
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  color: string;
  description: string;
  subcategories: SubCategory[];
};

export const SERVICE_CATALOGUE: ServiceCategory[] = [
  {
    slug: "mail-services",
    title: "Mail Services",
    tagline: "Enterprise email solutions",
    icon: "Mail",
    color: "blue",
    description: "Professional email infrastructure for individuals and businesses. From creation to bulk delivery analytics.",
    subcategories: [
      { id: "email-creation", label: "Email Creation", icon: "Plus" },
      { id: "email-management", label: "Email Management", icon: "Inbox" },
      { id: "temporary-email", label: "Temporary Email", icon: "Clock" },
      { id: "bulk-email-sender", label: "Bulk Email Sender", icon: "Send" },
      { id: "email-analytics", label: "Email Analytics", icon: "BarChart2" },
      { id: "others", label: "Others", icon: "MoreHorizontal" },
    ],
  },
  {
    slug: "ai-services",
    title: "AI Services",
    tagline: "Intelligent content generation",
    icon: "BrainCircuit",
    color: "purple",
    description: "AI-powered tools that automate content creation, writing, and creative tasks at scale.",
    subcategories: [
      { id: "blog-writer", label: "Blog Writer", icon: "FileText" },
      { id: "email-writer", label: "Email Writer", icon: "Mail" },
      { id: "caption-generator", label: "Caption Generator", icon: "MessageSquare" },
      { id: "social-media-generator", label: "Social Media Generator", icon: "Share2" },
      { id: "content-creator", label: "Content Creator", icon: "Wand2" },
      { id: "others", label: "Others", icon: "MoreHorizontal" },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    tagline: "Protect your digital assets",
    icon: "ShieldCheck",
    color: "green",
    description: "Comprehensive security tools and audits to safeguard your systems, data and infrastructure.",
    subcategories: [
      { id: "password-generator", label: "Password Generator", icon: "Key" },
      { id: "url-scanner", label: "URL Scanner", icon: "Search" },
      { id: "port-scanner", label: "Port Scanner", icon: "Wifi" },
      { id: "hash-generator", label: "Hash Generator", icon: "Hash" },
      { id: "security-audit", label: "Security Audit", icon: "ShieldAlert" },
      { id: "others", label: "Others", icon: "MoreHorizontal" },
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    tagline: "Modern web applications",
    icon: "Code2",
    color: "blue",
    description: "Full-stack web development from landing pages to complex SaaS platforms and enterprise systems.",
    subcategories: [
      { id: "portfolio-website", label: "Portfolio Website", icon: "User" },
      { id: "business-website", label: "Business Website", icon: "Building2" },
      { id: "ecommerce-website", label: "E-commerce Website", icon: "ShoppingCart" },
      { id: "dashboard-development", label: "Dashboard Development", icon: "LayoutDashboard" },
      { id: "landing-pages", label: "Landing Pages", icon: "Layout" },
      { id: "others", label: "Others", icon: "MoreHorizontal" },
    ],
  },
  {
    slug: "cloud-services",
    title: "Cloud Services",
    tagline: "Scalable cloud infrastructure",
    icon: "Cloud",
    color: "purple",
    description: "Reliable cloud storage, backup and management solutions for businesses of all sizes.",
    subcategories: [
      { id: "file-storage", label: "File Storage", icon: "HardDrive" },
      { id: "backup-system", label: "Backup System", icon: "Database" },
      { id: "file-sharing", label: "File Sharing", icon: "Share" },
      { id: "cloud-dashboard", label: "Dashboard", icon: "Monitor" },
      { id: "cloud-management", label: "Cloud Management", icon: "Settings" },
      { id: "others", label: "Others", icon: "MoreHorizontal" },
    ],
  },
  {
    slug: "automation-services",
    title: "Automation Services",
    tagline: "Streamline your workflows",
    icon: "Zap",
    color: "blue",
    description: "Intelligent automation solutions that eliminate repetitive tasks and boost operational efficiency.",
    subcategories: [
      { id: "workflow-automation", label: "Workflow Automation", icon: "GitBranch" },
      { id: "ai-chatbots", label: "AI Chatbots", icon: "Bot" },
      { id: "task-automation", label: "Task Automation", icon: "CheckSquare" },
      { id: "crm-automation", label: "CRM Automation", icon: "Users" },
      { id: "api-integration", label: "API Integration", icon: "Plug" },
      { id: "others", label: "Others", icon: "MoreHorizontal" },
    ],
  },
];

export const PROJECT_CATEGORIES = [
  { id: "web-apps", label: "Web Applications", icon: "Globe" },
  { id: "ai-projects", label: "AI Projects", icon: "BrainCircuit" },
  { id: "cyber-security", label: "Cyber Security Projects", icon: "Shield" },
  { id: "saas-products", label: "SaaS Products", icon: "Layers" },
  { id: "mobile-apps", label: "Mobile Applications", icon: "Smartphone" },
  { id: "others", label: "Others", icon: "MoreHorizontal" },
];

export const DASHBOARD_CATEGORIES = [
  { id: "admin-dashboard", label: "Admin Dashboard", icon: "LayoutDashboard" },
  { id: "analytics-dashboard", label: "Analytics Dashboard", icon: "BarChart3" },
  { id: "project-dashboard", label: "Project Dashboard", icon: "FolderKanban" },
  { id: "client-dashboard", label: "Client Dashboard", icon: "Users" },
  { id: "team-dashboard", label: "Team Dashboard", icon: "UserGroup" },
  { id: "others", label: "Others", icon: "MoreHorizontal" },
];

// ─── Admin / DB types ─────────────────────────────────────────
export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: "orange" | "red" | "green";
  sort_order: number;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  image_url: string | null;
  progress: number;
  category: string | null;
  sort_order: number;
};

export type Notification = {
  id: string;
  title: string;
  body: string | null;
  kind: string;
  active: boolean;
  created_at: string;
};

export type Announcement = {
  id: string;
  title: string;
  body: string | null;
  url: string | null;
  active: boolean;
  created_at: string;
};

// ─── Dynamic Supabase data ────────────────────────────────────
export type UserRequest = {
  id: string;
  full_name: string;
  work_required: string;
  contact_number: string;
  email: string | null;
  status: string;
  created_at: string;
};

export type ContactInfo = {
  id?: string;
  email: string;
  instagram: string;
  telegram: string | null;
  linkedin: string | null;
  founder: string;
};

type AppData = {
  contact: ContactInfo;
  loading: boolean;
};

const AppContext = createContext<AppData | undefined>(undefined);

const DEFAULT_CONTACT: ContactInfo = {
  email: "techzing14x@gmail.com",
  instagram: "neotasker",
  telegram: null,
  linkedin: null,
  founder: "Amar Maurya",
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [contact, setContact] = useState<ContactInfo>(DEFAULT_CONTACT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isConfigured) { setLoading(false); return; }
    db.from("contact_info").select("*").limit(1).maybeSingle().then(({ data }) => {
      if (data) setContact(data as ContactInfo);
      setLoading(false);
    });
  }, []);

  return (
    <AppContext.Provider value={{ contact, loading }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}
