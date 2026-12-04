"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency, formatCompactCurrency, formatDate } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import {
  Truck,
  CheckCircle2,
  Clock,
  Plus,
  ArrowRight,
  ShieldCheck,
  Building,
  DollarSign,
} from "lucide-react";
import { PurchaseOrderSeed } from "@/lib/db/mock-data";

export default function ProcurementPage() {
  const [purchaseOrders, setPurchaseOrders] = useState(erpStore.getPurchaseOrders());
  const [selectedPO, setSelectedPO] = useState<PurchaseOrderSeed | null>(null);

  const handleApprovePO = (poId: string, currentStatus: PurchaseOrderSeed["status"]) => {
    let nextStatus: PurchaseOrderSeed["status"] = "DEPARTMENT_APPROVED";

    if (currentStatus === "DRAFT" || currentStatus === "SUBMITTED") {
      nextStatus = "DEPARTMENT_APPROVED";
    } else if (currentStatus === "DEPARTMENT_APPROVED") {
      nextStatus = "FINANCE_APPROVED";
    } else if (currentStatus === "FINANCE_APPROVED") {
      nextStatus = "APPROVED";
    } else if (currentStatus === "APPROVED") {
      nextStatus = "ISSUED";
    }

    erpStore.updatePOStatus(poId, nextStatus);
    setPurchaseOrders([...erpStore.getPurchaseOrders()]);
  };

  const columns: Column<PurchaseOrderSeed>[] = [
    {
      header: "PO Number",
      accessorKey: "poNumber",
      cell: (row) => <span className="font-bold text-blue-600 dark:text-blue-400">{row.poNumber}</span>,
    },
    {
      header: "Governing Project",
      accessorKey: "project",
      cell: (row) => <span className="font-semibold text-slate-900 dark:text-white">{row.project}</span>,
    },
    {
      header: "Selected Vendor",
      accessorKey: "vendor",
    },
    {
      header: "Total PO Value",
      accessorKey: "totalAmount",
      cell: (row) => <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(row.totalAmount)}</span>,
    },
    {
      header: "Delivery Target",
      accessorKey: "deliveryDate",
      cell: (row) => formatDate(row.deliveryDate),
    },
    {
      header: "Workflow Status",
      accessorKey: "status",
      cell: (row) => {
        const variants: Record<string, "success" | "warning" | "destructive" | "default" | "secondary"> = {
          APPROVED: "success",
          ISSUED: "success",
          PARTIALLY_RECEIVED: "warning",
          COMPLETED: "success",
          FINANCE_APPROVED: "default",
          DEPARTMENT_APPROVED: "warning",
          DRAFT: "secondary",
        };
        return (
          <Badge variant={variants[row.status] || "default"}>
            {row.status.replace("_", " ")}
          </Badge>
        );
      },
    },
    {
      header: "Tiered Approval Action",
      cell: (row) => (
        <div>
          {row.status === "DEPARTMENT_APPROVED" && (
            <button
              onClick={() => handleApprovePO(row.id, row.status)}
              className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-xs"
            >
              Finance Sign-Off
            </button>
          )}
          {row.status === "FINANCE_APPROVED" && (
            <button
              onClick={() => handleApprovePO(row.id, row.status)}
              className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs"
            >
              Final Director Approval
            </button>
          )}
          {row.status === "APPROVED" && (
            <button
              onClick={() => handleApprovePO(row.id, row.status)}
              className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-slate-800 text-white hover:bg-slate-700 shadow-xs"
            >
              Issue PO to Vendor
            </button>
          )}
          {(row.status === "ISSUED" || row.status === "PARTIALLY_RECEIVED") && (
            <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Ready for GRN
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
            Procurement & Purchase Order Governance
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Automate Material Requirements (MRP), RFQ competitive bidding, and multi-tier authorized approval matrices.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 font-bold text-xs border border-emerald-200 dark:border-emerald-800">
            Total Committed POs: {formatCompactCurrency(
              purchaseOrders.reduce((sum, po) => sum + po.totalAmount, 0)
            )}
          </span>
        </div>
      </div>

      {/* PO Workflow Stage Infographic */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-md">
        <h3 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-4">
          Statutory Multi-Level Approval Pipeline
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-xs">
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
            <span className="text-[10px] text-slate-400 font-bold block">STAGE 1</span>
            <div className="font-bold text-white mt-0.5">Requisition</div>
            <span className="text-[10px] text-slate-400">Site Engineer</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
            <span className="text-[10px] text-slate-400 font-bold block">STAGE 2</span>
            <div className="font-bold text-white mt-0.5">Dept Approval</div>
            <span className="text-[10px] text-slate-400">Project Manager</span>
          </div>
          <div className="p-3 rounded-xl bg-blue-900/60 border border-blue-700/80">
            <span className="text-[10px] text-blue-300 font-bold block">STAGE 3</span>
            <div className="font-bold text-white mt-0.5">Finance Sign-Off</div>
            <span className="text-[10px] text-blue-300">Finance Manager</span>
          </div>
          <div className="p-3 rounded-xl bg-emerald-900/60 border border-emerald-700/80">
            <span className="text-[10px] text-emerald-300 font-bold block">STAGE 4</span>
            <div className="font-bold text-white mt-0.5">Final Approval</div>
            <span className="text-[10px] text-emerald-300">Director (&gt;₹1,00,000)</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
            <span className="text-[10px] text-slate-400 font-bold block">STAGE 5</span>
            <div className="font-bold text-white mt-0.5">PO Issuance</div>
            <span className="text-[10px] text-slate-400">Vendor Sent</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
            <span className="text-[10px] text-slate-400 font-bold block">STAGE 6</span>
            <div className="font-bold text-white mt-0.5">GRN Delivery</div>
            <span className="text-[10px] text-slate-400">Warehouse Receipt</span>
          </div>
        </div>
      </div>

      {/* PO DataTable */}
      <DataTable
        columns={columns}
        data={purchaseOrders}
        searchKey="poNumber"
        searchPlaceholder="Search POs by PO#, vendor or project..."
        filename="Purchase_Orders_Register"
      />
    </div>
  );
}
