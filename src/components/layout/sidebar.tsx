"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  FileSpreadsheet,
  FileText,
  Hammer,
  HardHat,
  Truck,
  Warehouse,
  Coins,
  ShieldAlert,
  ClipboardCheck,
  BarChart3,
  Settings,
  Layers,
  Wrench,
  Boxes,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavGroup {
  label: string;
  items: {
    title: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "OVERVIEW",
    items: [
      { title: "Executive Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Project Portfolio", href: "/projects", icon: Building2 },
    ],
  },
  {
    label: "COMMERCIAL & TENDERS",
    items: [
      { title: "Tenders & Bidding", href: "/tenders", icon: FileText, badge: 3 },
      { title: "Estimation & BOQ", href: "/estimation", icon: FileSpreadsheet },
      { title: "Contracts & Orders", href: "/contracts", icon: Layers },
    ],
  },
  {
    label: "PROJECT EXECUTION",
    items: [
      { title: "Site Operations (DPR)", href: "/construction", icon: HardHat, badge: "Live" },
      { title: "Engineering & Drawings", href: "/engineering", icon: Hammer },
      { title: "Equipment Roster", href: "/equipment", icon: Wrench },
    ],
  },
  {
    label: "SUPPLY CHAIN & STORES",
    items: [
      { title: "Procurement & RFQ", href: "/procurement", icon: Truck },
      { title: "Warehouses & Stock", href: "/inventory", icon: Warehouse },
      { title: "Material Catalog", href: "/inventory/materials", icon: Boxes },
    ],
  },
  {
    label: "FINANCIALS & ACCOUNTING",
    items: [
      { title: "Financial Overview", href: "/finance", icon: Coins },
      { title: "Budget vs Actuals", href: "/finance/budget", icon: BarChart3 },
    ],
  },
  {
    label: "GOVERNANCE & AUDIT",
    items: [
      { title: "Handover & Punch List", href: "/handover", icon: ClipboardCheck },
      { title: "Risk Register", href: "/risks", icon: ShieldAlert },
      { title: "Executive Reports", href: "/reports", icon: BarChart3 },
      { title: "Settings & RBAC", href: "/settings", icon: Settings },
    ],
  },
];

interface SidebarProps {
  currentRole: string;
  onRoleChange: (newRole: string) => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({
  currentRole,
  onRoleChange,
  mobileOpen = false,
  onMobileClose,
}: SidebarProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileOpen || !onMobileClose) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onMobileClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, onMobileClose]);

  const sidebarContent = (
    <div className="w-64 bg-[#0F172A] text-slate-300 flex flex-col h-full border-r border-slate-800 select-none">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-5 border-b border-slate-800 bg-[#0B132B] justify-between shrink-0">
        <Link
          href="/dashboard"
          onClick={onMobileClose}
          className="flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Building2 className="w-5 h-5 text-slate-950 stroke-[2.5]" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-white text-base tracking-tight leading-none">
              Construct<span className="text-amber-400">OS</span>
            </span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">
              Enterprise ERP
            </span>
          </div>
        </Link>
        {onMobileClose && (
          <button
            type="button"
            onClick={onMobileClose}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1">
            <div className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              {group.label}
            </div>
            {group.items.map((item) => {
              const isActive =
                item.href === "/dashboard"
                  ? pathname === "/dashboard" || pathname === "/"
                  : item.href === "/inventory"
                  ? pathname === "/inventory"
                  : item.href === "/finance"
                  ? pathname === "/finance"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onMobileClose}
                  className={cn(
                    "flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all group",
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={cn(
                        "w-4 h-4 shrink-0 transition-colors",
                        isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                      )}
                    />
                    <span className="truncate">{item.title}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={cn(
                        "text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0",
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* User & Role Switcher Simulator Footer */}
      <div className="p-3 border-t border-slate-800 bg-[#0B132B]/80 shrink-0">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-900/90 border border-slate-800">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-bold text-xs text-amber-400 border border-slate-600 shrink-0">
            SJ
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-white truncate">Sarah Jenkins</div>
            <select
              aria-label="Switch Active Role"
              value={currentRole}
              onChange={(e) => onRoleChange(e.target.value)}
              className="text-[11px] bg-transparent text-amber-400 font-medium cursor-pointer border-0 p-0 focus:outline-none focus:ring-0 w-full"
            >
              <option value="Project Director" className="bg-slate-900 text-white">Role: Project Director</option>
              <option value="Project Manager" className="bg-slate-900 text-white">Role: Project Manager</option>
              <option value="Site Engineer" className="bg-slate-900 text-white">Role: Site Engineer</option>
              <option value="Procurement Manager" className="bg-slate-900 text-white">Role: Procurement Mgr</option>
              <option value="Store Manager" className="bg-slate-900 text-white">Role: Store Manager</option>
              <option value="Finance Manager" className="bg-slate-900 text-white">Role: Finance Manager</option>
              <option value="Super Admin" className="bg-slate-900 text-white">Role: Super Admin</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:flex shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full max-w-[85vw] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
