"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Layers,
  MapPin,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";

interface WBSNode {
  code: string;
  name: string;
  weightage: number;
  progress: number;
  plannedDates: string;
  status: "COMPLETED" | "IN_PROGRESS" | "PENDING";
  subtasks?: {
    code: string;
    title: string;
    progress: number;
    responsible: string;
  }[];
}

const WBS_HIERARCHY: WBSNode[] = [
  {
    code: "1.0",
    name: "Substructure & Foundation",
    weightage: 20,
    progress: 100,
    plannedDates: "Jun 2025 - Nov 2025",
    status: "COMPLETED",
    subtasks: [
      { code: "1.1", title: "Excavation & Shoring", progress: 100, responsible: "GroundTech Subcon" },
      { code: "1.2", title: "Cast-in-Situ Raft Foundation M35", progress: 100, responsible: "Apex Civil Team" },
      { code: "1.3", title: "Basement 1 & 2 Retaining Walls", progress: 100, responsible: "Apex Civil Team" },
    ],
  },
  {
    code: "2.0",
    name: "Superstructure Reinforced Concrete (Levels 1 - 20)",
    weightage: 35,
    progress: 72,
    plannedDates: "Dec 2025 - Sep 2026",
    status: "IN_PROGRESS",
    subtasks: [
      { code: "2.1", title: "Podium Levels 1-4 Structural Core", progress: 100, responsible: "Apex Civil Team" },
      { code: "2.2", title: "Tower Floor Slabs Levels 5-14", progress: 85, responsible: "Apex Civil Team" },
      { code: "2.3", title: "Tower Floor Slabs Levels 15-20", progress: 30, responsible: "Apex Civil Team" },
    ],
  },
  {
    code: "3.0",
    name: "Building Envelope, Glass Curtain Wall & Facade",
    weightage: 15,
    progress: 40,
    plannedDates: "May 2026 - Nov 2026",
    status: "IN_PROGRESS",
    subtasks: [
      { code: "3.1", title: "Unitized Glass Panel Fabrication", progress: 80, responsible: "VisionGlass International" },
      { code: "3.2", title: "Curtain Wall Bracket Erection", progress: 45, responsible: "Apex Rigging Crew" },
    ],
  },
  {
    code: "4.0",
    name: "MEP (Mechanical, Electrical, Plumbing & Fire Protection)",
    weightage: 20,
    progress: 35,
    plannedDates: "Apr 2026 - Feb 2027",
    status: "IN_PROGRESS",
    subtasks: [
      { code: "4.1", title: "Electrical Risers & Busduct Installation", progress: 50, responsible: "ThermaFlow MEP" },
      { code: "4.2", title: "HVAC Chilled Water Piping", progress: 35, responsible: "ThermaFlow MEP" },
      { code: "4.3", title: "Fire Sprinkler Main Headers", progress: 20, responsible: "SafeFlow Systems" },
    ],
  },
  {
    code: "5.0",
    name: "Architectural Finishing & Commissioning",
    weightage: 10,
    progress: 10,
    plannedDates: "Oct 2026 - Apr 2027",
    status: "PENDING",
    subtasks: [
      { code: "5.1", title: "Drywall Partitions & Ceilings", progress: 20, responsible: "Interior Craft Subcon" },
      { code: "5.2", title: "Testing, Commissioning & Handover", progress: 0, responsible: "Joint QA/QC Board" },
    ],
  },
];

export default function ProjectsPage() {
  const projects = erpStore.getProjects();
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    "1.0": true,
    "2.0": true,
  });

  const toggleNode = (code: string) => {
    setExpandedNodes((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Project Portfolio & Work Breakdown Structure (WBS)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            End-to-end execution governance, hierarchical work packages, weighted milestones, and earned value metrics.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 font-bold text-xs border border-blue-200 dark:border-blue-800">
            {projects.length} Active Enterprise Projects
          </span>
        </div>
      </div>

      {/* Projects Grid Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs hover:border-blue-300 dark:hover:border-blue-800 transition-all space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  {proj.code}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {proj.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{proj.location}</span>
                </div>
              </div>
              <Badge variant={proj.status === "ACTIVE" ? "success" : "default"}>
                {proj.status}
              </Badge>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-400">Weighted Project Completion</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">{proj.progress}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${proj.progress}%` }}
                />
              </div>
            </div>

            {/* Financial & Site KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">Baseline Budget</span>
                <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(proj.baselineCost)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Actual Spent</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{formatCurrency(proj.actualCost)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Manpower</span>
                <span className="font-bold text-slate-900 dark:text-white">{proj.workersOnSite} Workers</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive WBS Work Packages Hierarchy (Section 4 Module 4) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Work Breakdown Structure (WBS) — Apex Commercial Tower
            </h3>
          </div>
          <span className="text-xs text-slate-500">5 Master Phases • Weighted Progress Algorithm</span>
        </div>

        <div className="space-y-3">
          {WBS_HIERARCHY.map((node) => {
            const isExpanded = expandedNodes[node.code];
            return (
              <div
                key={node.code}
                className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
              >
                {/* Node Row Header */}
                <div
                  onClick={() => toggleNode(node.code)}
                  className="p-4 bg-slate-50/80 dark:bg-slate-800/60 hover:bg-slate-100/80 dark:hover:bg-slate-800 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <button className="text-slate-400 hover:text-slate-600">
                      {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-xs text-blue-600 dark:text-blue-400">{node.code}</span>
                        <span className="font-bold text-sm text-slate-900 dark:text-white">{node.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                          Weight: {node.weightage}%
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Planned Window: {node.plannedDates}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 w-full sm:w-auto pl-7 sm:pl-0">
                    <div className="flex-1 sm:flex-none sm:w-36 sm:text-right">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">{node.progress}%</div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${node.progress}%` }}
                        />
                      </div>
                    </div>
                    <Badge variant={node.status === "COMPLETED" ? "success" : "default"}>
                      {node.status}
                    </Badge>
                  </div>
                </div>

                {/* Subtasks */}
                {isExpanded && node.subtasks && (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/60 bg-white dark:bg-slate-900">
                    {node.subtasks.map((st) => (
                      <div
                        key={st.code}
                        className="pl-6 sm:pl-12 pr-3 sm:pr-6 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs hover:bg-slate-50/50 dark:hover:bg-slate-800/30"
                      >
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="font-mono text-slate-400 text-[11px]">{st.code}</span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">{st.title}</span>
                          <span className="text-[10px] text-slate-400">({st.responsible})</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-slate-700 dark:text-slate-300">{st.progress}%</span>
                          {st.progress === 100 ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <Clock className="w-4 h-4 text-amber-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
