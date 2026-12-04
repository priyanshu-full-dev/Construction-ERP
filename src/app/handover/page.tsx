"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatDate } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, CheckCircle2, Clock, AlertCircle, FileCheck, ShieldCheck } from "lucide-react";
import { PunchListSeed } from "@/lib/db/mock-data";

export default function HandoverPage() {
  const [punchList, setPunchList] = useState(erpStore.getPunchList());

  const handleUpdateStatus = (id: string, newStatus: PunchListSeed["status"]) => {
    erpStore.updatePunchStatus(id, newStatus);
    setPunchList([...erpStore.getPunchList()]);
  };

  const columns: Column<PunchListSeed>[] = [
    {
      header: "Item Number",
      accessorKey: "itemNumber",
      cell: (row) => <span className="font-bold text-blue-600 dark:text-blue-400">{row.itemNumber}</span>,
    },
    {
      header: "Project",
      accessorKey: "project",
      cell: (row) => <span className="font-semibold text-slate-900 dark:text-white">{row.project}</span>,
    },
    {
      header: "Defect / Punch Item Description",
      accessorKey: "title",
      cell: (row) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white">{row.title}</div>
          <div className="text-[11px] text-slate-400">Location: {row.location}</div>
        </div>
      ),
    },
    {
      header: "Trade",
      accessorKey: "trade",
      cell: (row) => (
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          {row.trade}
        </span>
      ),
    },
    {
      header: "Assigned Contractor",
      accessorKey: "assignedTo",
    },
    {
      header: "Rectification Target",
      accessorKey: "dueDate",
      cell: (row) => formatDate(row.dueDate),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (row) => {
        const variants: Record<string, "success" | "warning" | "default" | "secondary"> = {
          CLOSED: "success",
          READY_FOR_INSPECTION: "warning",
          IN_PROGRESS: "default",
          OPEN: "secondary",
        };
        return <Badge variant={variants[row.status] || "default"}>{row.status.replace("_", " ")}</Badge>;
      },
    },
    {
      header: "Verification Action",
      cell: (row) => (
        <div>
          {row.status === "OPEN" && (
            <button
              onClick={() => handleUpdateStatus(row.id, "IN_PROGRESS")}
              className="px-2 py-1 text-[10px] font-bold rounded bg-blue-50 text-blue-700 hover:bg-blue-100"
            >
              Start Work
            </button>
          )}
          {row.status === "IN_PROGRESS" && (
            <button
              onClick={() => handleUpdateStatus(row.id, "READY_FOR_INSPECTION")}
              className="px-2 py-1 text-[10px] font-bold rounded bg-amber-50 text-amber-700 hover:bg-amber-100"
            >
              Ready for QC
            </button>
          )}
          {row.status === "READY_FOR_INSPECTION" && (
            <button
              onClick={() => handleUpdateStatus(row.id, "CLOSED")}
              className="px-2 py-1 text-[10px] font-bold rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
            >
              Pass & Close
            </button>
          )}
          {row.status === "CLOSED" && (
            <span className="text-emerald-600 font-semibold text-[11px] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Certified
            </span>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Commissioning, Handover & Punch List Registry
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Resolve all architectural defects, test MEP systems, and secure client handover certificates.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 font-bold text-xs border border-emerald-200 dark:border-emerald-800">
            Handover Readiness: 94%
          </span>
        </div>
      </div>

      {/* Handover Certificate Summary Box */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-6 rounded-2xl border border-blue-900/60 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shrink-0">
            <FileCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white">
              Civic Hospital Pediatric Wing — Handover Milestone Active
            </h3>
            <p className="text-xs text-blue-200 mt-0.5">
              Target completion date: August 15, 2026 • 2 Open punch list items remaining before final handover certificate sign-off.
            </p>
          </div>
        </div>
        <button
          onClick={() => alert("Client Handover Certificate will unlock when all punch items are marked CLOSED.")}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all shrink-0"
        >
          View Client Certificate
        </button>
      </div>

      {/* Punchlist Table */}
      <DataTable
        columns={columns}
        data={punchList}
        searchKey="title"
        searchPlaceholder="Filter punch list by defect title, trade or contractor..."
        filename="Punch_List_Register"
      />
    </div>
  );
}
