"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lightbulb,
  Layers,
  Sparkles,
  StickyNote,
  X,
} from "lucide-react";
import { PAGE_GUIDES, getPageGuide } from "@/lib/guide/page-guides";
import { cn } from "@/lib/utils";

type GuideLang = "hi" | "en";

export function ClientGuideNote() {
  const pathname = usePathname();
  const activeRouteGuide = getPageGuide(pathname || "/dashboard");

  const [isExpanded, setIsExpanded] = useState(false);
  const [lang, setLang] = useState<GuideLang>("hi");
  const [selectedPath, setSelectedPath] = useState(activeRouteGuide.path);
  const asideRef = useRef<HTMLElement>(null);

  // Sync note to new page and auto-close back to the button on route change
  useEffect(() => {
    setSelectedPath(activeRouteGuide.path);
    setIsExpanded(false);
  }, [pathname, activeRouteGuide.path]);

  // Auto-close back to the button when clicking anywhere outside the opened note
  useEffect(() => {
    if (!isExpanded) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (asideRef.current && !asideRef.current.contains(event.target as Node)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isExpanded]);

  const currentIndex = Math.max(
    0,
    PAGE_GUIDES.findIndex((g) => g.path === selectedPath)
  );
  const guide = PAGE_GUIDES[currentIndex] || activeRouteGuide;
  const isViewingAnotherPage = guide.path !== activeRouteGuide.path;

  const goPrev = () => {
    const prevIdx = (currentIndex - 1 + PAGE_GUIDES.length) % PAGE_GUIDES.length;
    setSelectedPath(PAGE_GUIDES[prevIdx].path);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % PAGE_GUIDES.length;
    setSelectedPath(PAGE_GUIDES[nextIdx].path);
  };

  if (!isExpanded) {
    return (
      <aside
        aria-label="Client Demo Page Guide"
        className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 max-w-[calc(100vw-1.5rem)]"
      >
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          aria-expanded={false}
          className="group flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white shadow-xl shadow-slate-950/30 border border-slate-700/80 transition-all hover:scale-[1.02] active:scale-[0.98] max-w-full"
        >
          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-sm">
            <StickyNote className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
          </span>
          <div className="text-left pr-1 min-w-0">
            <span className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold block leading-none">
              Page Note
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-white leading-tight truncate block max-w-[160px] sm:max-w-[220px]">
              {activeRouteGuide.title}
            </span>
          </div>
        </button>
      </aside>
    );
  }

  return (
    <aside
      ref={asideRef}
      aria-label="Client Demo Page Guide"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setIsExpanded(false);
        }
      }}
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:bottom-4 sm:right-4 z-40 sm:w-[400px] max-h-[calc(100dvh-1.5rem)] sm:max-h-[82dvh] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl shadow-slate-950/25 overflow-hidden flex flex-col"
    >
      {/* Top Header Bar */}
      <div className="bg-[#0F172A] text-white px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-sm">
            <BookOpen className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                Client Guide Note
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                {currentIndex + 1}/{PAGE_GUIDES.length}
              </span>
            </div>
            <h2 className="text-xs font-bold text-white truncate">
              {guide.group} • {guide.title}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Guide Language"
            className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700"
          >
            <button
              type="button"
              onClick={() => setLang("hi")}
              className={cn(
                "px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors",
                lang === "hi"
                  ? "bg-amber-400 text-slate-950"
                  : "text-slate-300 hover:text-white"
              )}
            >
              Hinglish
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={cn(
                "px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors",
                lang === "en"
                  ? "bg-amber-400 text-slate-950"
                  : "text-slate-300 hover:text-white"
              )}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            aria-expanded={true}
            aria-label="Close Client Guide Note"
            title="Close note"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Page-by-Page Switcher Bar */}
      <div className="px-3 py-2 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous page note"
          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <select
          aria-label="Select ERP page explanation"
          value={guide.path}
          onChange={(e) => setSelectedPath(e.target.value)}
          className="flex-1 min-w-0 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {PAGE_GUIDES.map((g, idx) => (
            <option key={g.path} value={g.path}>
              {idx + 1}. {g.group} — {g.title}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next page note"
          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Previewing another page banner */}
      {isViewingAnotherPage && (
        <div className="px-3 sm:px-4 py-1.5 bg-blue-50 dark:bg-blue-950/60 border-b border-blue-200 dark:border-blue-900 flex items-center justify-between text-[11px] shrink-0">
          <span className="font-semibold text-blue-700 dark:text-blue-300 truncate">
            Previewing: {guide.title}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedPath(activeRouteGuide.path)}
              className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white font-medium underline"
            >
              Current Page
            </button>
            <Link
              href={guide.path}
              className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              <span>Open</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      )}

      {/* Scrollable Page & Section Breakdown */}
      <div className="p-3 sm:p-4 space-y-3 sm:space-y-3.5 flex-1 min-h-0 overflow-y-auto text-xs">
        {/* What this page does */}
        <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>
              {lang === "hi" ? "Ye Page Kya Kaam Karta Hai" : "What This Page Does"}
            </span>
          </div>
          <p className="text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
            {guide.summary[lang]}
          </p>
        </div>

        {/* Section-by-Section Guide */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            {lang === "hi"
              ? "Page Ke Sections (Client Ko Kaise Samjhayein)"
              : "Page Sections Breakdown"}
          </h3>
          <ul className="space-y-2">
            {guide.sections.map((sec) => (
              <li
                key={sec.name}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800"
              >
                <div className="font-bold text-slate-900 dark:text-white text-[11px]">
                  {sec.name}
                </div>
                <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed text-[11px]">
                  {sec[lang]}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Key Client Value Highlight */}
        <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>
              {lang === "hi" ? "Client Ko Batane Wala Fayda" : "Key Client Value"}
            </span>
          </div>
          <p className="text-slate-700 dark:text-slate-200 leading-relaxed text-[11px] font-medium">
            {guide.clientPitch[lang]}
          </p>
        </div>
      </div>

      {/* Footer Hint */}
      <div className="px-3 sm:px-4 py-2 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[10px] text-slate-500 dark:text-slate-400 shrink-0">
        <span className="flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-500" />
          {lang === "hi"
            ? "Bahar click ya page badalne par auto-band hoga"
            : "Closes on outside click or page change"}
        </span>
        <span className="font-mono text-slate-400">{guide.path}</span>
      </div>
    </aside>
  );
}
