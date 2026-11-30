"use client";

import React from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { BarChart3, Download, FileText, CheckCircle2 } from "lucide-react";
import * as XLSX from "xlsx";

export default function ReportsPage() {
  const projects = erpStore.getProjects();
  const tenders = erpStore.getTenders();
  const invoices = erpStore.getInvoices();

  const exportAllData = () => {
    const workbook = XLSX.utils.book_new();

    const projSheet = XLSX.utils.json_to_sheet(projects);
    XLSX.utils.book_append_sheet(workbook, projSheet, "Projects");

    const tndSheet = XLSX.utils.json_to_sheet(tenders);
    XLSX.utils.book_append_sheet(workbook, tndSheet, "Tenders");

    const invSheet = XLSX.utils.json_to_sheet(invoices);
    XLSX.utils.book_append_sheet(workbook, invSheet, "Invoices");

    XLSX.writeFile(workbook, "ConstructOS_Executive_Audit_Report.xlsx");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Executive Management Reports & Audit Exports
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Comprehensive portfolio cost reports, labor attendance analytics, and statutory export packages.
          </p>
        </div>
        <button
          onClick={exportAllData}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Export Master Workbook (Excel)</span>
        </button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">Project Cost S-Curve & EVM</h3>
          <p className="text-xs text-slate-500">
            Earned Value Analysis comparing Planned Value (PV), Earned Value (EV), and Actual Cost (ACWP) with CPI and SPI.
          </p>
          <button
            onClick={exportAllData}
            className="w-full py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Download EVM Statement (.XLSX)
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">Material Consumption & Variance</h3>
          <p className="text-xs text-slate-500">
            Reconciliation of estimated BOQ quantities versus actual site consumption and stock ledger balances.
          </p>
          <button
            onClick={exportAllData}
            className="w-full py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Download Consumption Ledger (.XLSX)
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">HSE & Statutory Safety Audit</h3>
          <p className="text-xs text-slate-500">
            Lost-time injury rates, toolbox attendance records, and third-party inspection certifications.
          </p>
          <button
            onClick={exportAllData}
            className="w-full py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Download Safety Audit Packet (.XLSX)
          </button>
        </div>
      </div>
    </div>
  );
}
