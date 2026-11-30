"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, AlertTriangle, CheckCircle2, Plus } from "lucide-react";
import { RiskSeed } from "@/lib/db/mock-data";

export default function RisksPage() {
  const [risks, setRisks] = useState(erpStore.getRisks());

  const columns: Column<RiskSeed>[] = [
    {
      header: "Risk Code",
      accessorKey: "riskCode",
      cell: (row) => <span className="font-bold text-blue-600 dark:text-blue-400">{row.riskCode}</span>,
    },
    {
      header: "Project",
      accessorKey: "project",
      cell: (row) => <span className="font-semibold text-slate-900 dark:text-white">{row.project}</span>,
    },
    {
      header: "Risk Title & Hazard Description",
      accessorKey: "title",
      cell: (row) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white">{row.title}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Mitigation: {row.mitigation}</div>
        </div>
      ),
    },
    {
      header: "Category",
      accessorKey: "category",
      cell: (row) => (
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          {row.category}
        </span>
      ),
    },
    {
      header: "Probability × Impact",
      cell: (row) => (
        <span className="font-mono font-bold text-xs">
          P: {row.probability}/5 • I: {row.impact}/5 (Score: {row.probability * row.impact})
        </span>
      ),
    },
    {
      header: "Severity",
      accessorKey: "severity",
      cell: (row) => {
        const variants: Record<string, "danger" | "warning" | "neutral"> = {
          CRITICAL: "danger",
          HIGH: "danger",
          MEDIUM: "warning",
          LOW: "neutral",
        };
        return (
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
              row.severity === "CRITICAL" || row.severity === "HIGH"
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : row.severity === "MEDIUM"
                ? "bg-amber-50 text-amber-700 border-amber-200"
                : "bg-slate-100 text-slate-700 border-slate-200"
            }`}
          >
            {row.severity}
          </span>
        );
      },
    },
    {
      header: "Action Owner",
      accessorKey: "owner",
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (row) => <Badge variant={row.status === "MITIGATED" ? "success" : "default"}>{row.status}</Badge>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Enterprise Risk Register & Mitigation Engine
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
              ISO 31000 Risk Model
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track financial, schedule, geotechnical, safety, and supply chain threats across all active projects.
          </p>
        </div>
      </div>

      {/* Risk Table */}
      <DataTable
        columns={columns}
        data={risks}
        searchKey="title"
        searchPlaceholder="Filter risks by title, owner, or project..."
        filename="Risk_Register"
      />
    </div>
  );
}
