"use client";

import React, { useState } from "react";
import {
  Search,
  Bell,
  Sun,
  ShieldCheck,
  Building,
  CheckCircle2,
  AlertTriangle,
  X,
  Menu,
} from "lucide-react";
import { erpStore } from "@/lib/db/store";
import Link from "next/link";

interface HeaderProps {
  currentProject: string;
  onProjectChange: (projId: string) => void;
  onOpenMobileMenu?: () => void;
}

export function Header({ currentProject, onProjectChange, onOpenMobileMenu }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const projects = erpStore.getProjects();
  const selected = projects.find((p) => p.id === currentProject) || projects[0];
  const notifications = erpStore.notifications;
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 flex items-center justify-between gap-2 sticky top-0 z-30">
      {/* Mobile Menu Trigger + Project Switcher */}
      <div className="flex items-center gap-2.5 sm:gap-4 min-w-0 flex-1">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div className="relative min-w-0 flex-1 sm:flex-initial">
          <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block leading-none mb-1 truncate">
            Active Construction Project
          </label>
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <Building className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <select
              aria-label="Select Active Construction Project"
              value={selected.id}
              onChange={(e) => onProjectChange(e.target.value)}
              className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white bg-transparent border-none p-0 pr-2 focus:ring-0 cursor-pointer font-sans max-w-[180px] sm:max-w-xs truncate"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id} className="dark:bg-slate-800 dark:text-white">
                  {p.name}
                </option>
              ))}
            </select>
            <span className="hidden sm:inline-flex text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 font-semibold border border-emerald-200 dark:border-emerald-800 shrink-0">
              {selected.status}
            </span>
          </div>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="hidden xl:flex items-center relative w-80 2xl:w-96 shrink-0">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
        <input
          type="text"
          placeholder="Search projects, RFIs, drawings, BOQ items... (Press ⌘K)"
          className="w-full pl-9 pr-12 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
        />
        <kbd className="absolute right-3 text-[10px] font-mono text-slate-400 bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-600">
          ⌘K
        </kbd>
      </div>

      {/* Weather, HSE & Action Hub */}
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {/* Live HSE Badge */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {selected.ltiDays} Days LTI Free
          </span>
        </div>

        {/* Live Weather */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <Sun className="w-4 h-4 text-amber-500" />
          <span>28°C Site Weather</span>
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500 ring-2 ring-white dark:ring-slate-900" />
            )}
          </button>

          {/* Notifications Flyout */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Notifications ({unreadCount} new)
                </span>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                {notifications.map((n) => (
                  <Link
                    key={n.id}
                    href={n.link}
                    onClick={() => setShowNotifications(false)}
                    className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 block transition-colors"
                  >
                    <div className="flex items-start gap-2">
                      {n.type === "APPROVAL" ? (
                        <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white">
                          {n.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                          {n.message}
                        </div>
                        <span className="text-[10px] text-slate-400 mt-1 block">
                          {n.createdAt}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
