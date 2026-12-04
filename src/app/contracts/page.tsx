"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency, formatCompactCurrency, formatDate } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Layers, ShieldCheck, FileCheck, ArrowUpRight } from "lucide-react";
import { ContractSeed } from "@/lib/db/mock-data";

export default function ContractsPage() {
  const [contracts] = useState(erpStore.contracts);

  const changeOrders = [
    {
      id: "co-01",
      orderNumber: "CO-2026-003",
      contract: "Apex Tower Civil & Structural Core Contract",
      title: "Additional Substructure Waterproofing Membrane & French Drains",
      costImpact: 145000,
      scheduleDays: 7,
      status: "APPROVED",
      justification: "Unforeseen high water table discovered during basement excavation pit inspection.",
    },
    {
      id: "co-02",
      orderNumber: "CO-2026-004",
      contract: "Viaduct Package 4 Construction Works",
      title: "Pier 18 Foundation Modification to Cast-in-Situ Bored Piles",
      costImpact: 320000,
      scheduleDays: 14,
      status: "PENDING_CLIENT_APPROVAL",
      justification: "Geotechnical report recommendation due to rock fissure strata.",
    },
  ];

  const columns: Column<ContractSeed>[] = [
    {
      header: "Contract Number",
      accessorKey: "contractNumber",
      cell: (row) => <span className="font-bold text-blue-600 dark:text-blue-400">{row.contractNumber}</span>,
    },
    {
      header: "Contract Title",
      accessorKey: "title",
      cell: (row) => <span className="font-semibold text-slate-900 dark:text-white">{row.title}</span>,
    },
    {
      header: "Client / Owner",
      accessorKey: "client",
    },
    {
      header: "Contract Value",
      accessorKey: "contractValue",
      cell: (row) => <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(row.contractValue)}</span>,
    },
    {
      header: "Retention (5-7.5%)",
      accessorKey: "retentionAmount",
      cell: (row) => (
        <div>
          <span className="font-semibold text-amber-600 dark:text-amber-400">{formatCurrency(row.retentionAmount)}</span>
          <span className="text-[10px] text-slate-400 block">({row.retentionRate}%)</span>
        </div>
      ),
    },
    {
      header: "Advance Payment",
      accessorKey: "advancePayment",
      cell: (row) => <span>{formatCurrency(row.advancePayment)}</span>,
    },
    {
      header: "Duration",
      cell: (row) => (
        <span className="text-slate-600 dark:text-slate-400">
          {formatDate(row.startDate)} to {formatDate(row.endDate)}
        </span>
      ),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (row) => <Badge variant="success">{row.status}</Badge>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Commercial Contracts & Change Orders
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Governing contracts, retention escrow, advance payment recoveries, and variation orders.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 font-bold text-xs border border-emerald-200 dark:border-emerald-800">
            Total Contract Portfolio: {formatCompactCurrency(
              contracts.reduce((sum, c) => sum + c.contractValue, 0)
            )}
          </span>
        </div>
      </div>

      {/* Contracts Table */}
      <DataTable
        columns={columns}
        data={contracts}
        searchKey="title"
        searchPlaceholder="Filter contracts by title, client or contract number..."
        filename="Contracts_Register"
      />

      {/* Change Orders Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Approved & Pending Variation / Change Orders
            </h3>
          </div>
          <span className="text-xs text-slate-500">2 Active Variations</span>
        </div>

        <div className="space-y-3">
          {changeOrders.map((co) => (
            <div
              key={co.id}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-blue-600 dark:text-blue-400">{co.orderNumber}</span>
                  <span className="text-xs font-semibold text-slate-900 dark:text-white">{co.title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                    {co.status.replace("_", " ")}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{co.justification}</div>
                <div className="text-[10px] text-slate-400">Governing: {co.contract}</div>
              </div>

              <div className="flex items-center gap-6 shrink-0 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">Cost Impact</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">+{formatCurrency(co.costImpact)}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Schedule Impact</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">+{co.scheduleDays} Days</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
