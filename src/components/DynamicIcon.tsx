import React from "react";
import {
  Mail, BrainCircuit, ShieldCheck, Code2, Cloud, Zap, Globe,
  Layers, Smartphone, Shield, LayoutDashboard, BarChart3, FolderKanban,
  Users, MoreHorizontal, Plus, Inbox, Clock, Send, BarChart2,
  FileText, MessageSquare, Share2, Wand2, Key, Search, Wifi, Hash,
  ShieldAlert, User, Building2, ShoppingCart, Layout, HardDrive,
  Database, Share, Monitor, Settings, GitBranch, Bot, CheckSquare,
  Plug, ArrowRight, ChevronRight, Sparkles, Star, Check, X,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Mail, BrainCircuit, ShieldCheck, Code2, Cloud, Zap, Globe,
  Layers, Smartphone, Shield, LayoutDashboard, BarChart3, FolderKanban,
  Users, MoreHorizontal, Plus, Inbox, Clock, Send, BarChart2,
  FileText, MessageSquare, Share2, Wand2, Key, Search, Wifi, Hash,
  ShieldAlert, User, Building2, ShoppingCart, Layout, HardDrive,
  Database, Share, Monitor, Settings, GitBranch, Bot, CheckSquare,
  Plug, ArrowRight, ChevronRight, Sparkles, Star, Check, X,
};

export { DI as DynamicIcon };
export function DI({ name, size = 18, className, style }: { name: string; size?: number; className?: string; style?: React.CSSProperties }) {
  const Icon = MAP[name] || MoreHorizontal;
  return <Icon size={size} className={className} style={style} />;
}
