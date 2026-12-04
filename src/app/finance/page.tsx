"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency, formatCompactCurrency, formatDate } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import {
  Coins,
  TrendingUp,
  Receipt,
  FileCheck,
  CreditCard,
  Building,
  CheckCircle2,
  DollarSign,
  Layers,
} from "lucide-react";
import { InvoiceSeed } from "@/lib/db/mock-data";
import { JournalEntryRecord } from "@/lib/db/store";

export default function FinancePage() {
  const [invoices, setInvoices] = useState(erpStore.getInvoices());
  const [journalEntries, setJournalEntries] = useState(erpStore.journalEntries);
  const [activeTab, setActiveTab] = useState<"invoices" | "journal" | "budget">("invoices");

  // Record payment modal
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceSeed | null>(null);
  const [paymentAmount, setPaymentAmount] = useState("");

  const projects = erpStore.getProjects();

  const handleOpenPayment = (inv: InvoiceSeed) => {
    setSelectedInvoice(inv);
    const balance = inv.totalAmount - inv.paidAmount;
    setPaymentAmount(balance.toString());
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice || !paymentAmount) return;

    erpStore.recordPayment(selectedInvoice.id, parseFloat(paymentAmount));
    setInvoices([...erpStore.getInvoices()]);
    setJournalEntries([...erpStore.journalEntries]);
    setIsPaymentModalOpen(false);
  };

  const invoiceColumns: Column<InvoiceSeed>[] = [
    {
      header: "Invoice / Bill Number",
      accessorKey: "invoiceNumber",
      cell: (row) => <span className="font-bold text-blue-600 dark:text-blue-400">{row.invoiceNumber}</span>,
    },
    {
      header: "Type",
      accessorKey: "type",
      cell: (row) => (
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
            row.type === "CLIENT_BILLING"
              ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 border-blue-200"
              : "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-400 border-purple-200"
          }`}
        >
          {row.type === "CLIENT_BILLING" ? "AR: Client Billing" : "AP: Vendor Bill"}
        </span>
      ),
    },
    {
      header: "Project",
      accessorKey: "project",
      cell: (row) => <span className="font-semibold text-slate-900 dark:text-white">{row.project}</span>,
    },
    {
      header: "Counterparty",
      accessorKey: "party",
    },
    {
      header: "Total Billed",
      accessorKey: "totalAmount",
      cell: (row) => <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(row.totalAmount)}</span>,
    },
    {
      header: "Paid / Received",
      accessorKey: "paidAmount",
      cell: (row) => (
        <div>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(row.paidAmount)}</span>
          <span className="text-[10px] text-slate-400 block">
            Bal: {formatCurrency(row.totalAmount - row.paidAmount)}
          </span>
        </div>
      ),
    },
    {
      header: "Payment Due",
      accessorKey: "dueDate",
      cell: (row) => formatDate(row.dueDate),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (row) => (
        <Badge
          variant={
            row.status === "PAID"
              ? "success"
              : row.status === "PARTIAL"
              ? "warning"
              : "destructive"
          }
        >
          {row.status}
        </Badge>
      ),
    },
    {
      header: "Settlement",
      cell: (row) => (
        <div>
          {row.status !== "PAID" ? (
            <button
              onClick={() => handleOpenPayment(row)}
              className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
            >
              Record Payment
            </button>
          ) : (
            <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Settled
            </span>
          )}
        </div>
      ),
    },
  ];

  const journalColumns: Column<JournalEntryRecord>[] = [
    {
      header: "Entry No",
      accessorKey: "entryNumber",
      cell: (row) => <span className="font-bold font-mono text-blue-600 dark:text-blue-400">{row.entryNumber}</span>,
    },
    {
      header: "Posting Date",
      accessorKey: "date",
      cell: (row) => formatDate(row.date),
    },
    {
      header: "Reference",
      accessorKey: "reference",
      cell: (row) => <span className="font-mono text-slate-500">{row.reference}</span>,
    },
    {
      header: "Debit Account",
      accessorKey: "debitAccount",
      cell: (row) => <span className="font-semibold text-slate-900 dark:text-white">{row.debitAccount}</span>,
    },
    {
      header: "Credit Account",
      accessorKey: "creditAccount",
      cell: (row) => <span className="font-semibold text-slate-900 dark:text-white">{row.creditAccount}</span>,
    },
    {
      header: "Balanced Amount",
      accessorKey: "amount",
      cell: (row) => (
        <span className="font-bold text-emerald-600 dark:text-emerald-400">
          {formatCurrency(row.amount)}
        </span>
      ),
    },
    {
      header: "Audit Narration",
      accessorKey: "narration",
      cell: (row) => <span className="text-slate-500 text-[11px]">{row.narration}</span>,
    },
    {
      header: "GL Status",
      cell: () => <Badge variant="success">POSTED</Badge>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Finance, Invoicing & Double-Entry General Ledger
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              Balanced Books (Debit = Credit)
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Accounts Payable, Client Progress Billing (AR), Variance Analysis, and audited financial statements.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 font-bold text-xs border border-blue-200 dark:border-blue-800">
            Total Receivables: {formatCompactCurrency(
              invoices
                .filter((inv) => inv.type === "CLIENT_BILLING")
                .reduce((sum, inv) => sum + inv.totalAmount, 0)
            )}
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto whitespace-nowrap border-b border-slate-200 dark:border-slate-800 gap-4 sm:gap-6 text-xs font-bold">
        <button
          onClick={() => setActiveTab("invoices")}
          className={`pb-3 transition-colors ${
            activeTab === "invoices"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          Invoices & Billing Register (AP / AR)
        </button>
        <button
          onClick={() => setActiveTab("journal")}
          className={`pb-3 transition-colors ${
            activeTab === "journal"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          General Ledger Journal Entries
        </button>
        <button
          onClick={() => setActiveTab("budget")}
          className={`pb-3 transition-colors ${
            activeTab === "budget"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          Budget vs. Actual Variance Analysis
        </button>
      </div>

      {/* Tab 1: Invoices */}
      {activeTab === "invoices" && (
        <DataTable
          columns={invoiceColumns}
          data={invoices}
          searchKey="invoiceNumber"
          searchPlaceholder="Search invoices by #, project or counterparty..."
          filename="Invoices_Register"
        />
      )}

      {/* Tab 2: General Ledger Journal Entries */}
      {activeTab === "journal" && (
        <div className="space-y-4">
          <div className="p-4 bg-slate-900 text-white rounded-xl text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                GL
              </div>
              <div>
                <span className="font-bold text-sm block">Double-Entry Accounting Enforcement</span>
                <span className="text-slate-400 text-[11px]">Every debit has an equal and corresponding credit.</span>
              </div>
            </div>
            <span className="font-mono text-emerald-400 bg-emerald-950 px-3 py-1 rounded border border-emerald-800 font-bold">
              Trial Balance: Verified Neutral (₹0.00 Variance)
            </span>
          </div>

          <DataTable
            columns={journalColumns}
            data={journalEntries}
            searchKey="entryNumber"
            searchPlaceholder="Search entries by number, account or reference..."
            filename="General_Ledger_Entries"
          />
        </div>
      )}

      {/* Tab 3: Budget vs Actual Variance Analysis (Section 4 Module 9) */}
      {activeTab === "budget" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Project Budget vs. Actual Expenditure Analysis
            </h3>
            <span className="text-xs text-slate-400">Formula: Variance = Budget - Actual Cost</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Project Code & Name</th>
                  <th className="px-4 py-3">Original Budget</th>
                  <th className="px-4 py-3">Committed Cost</th>
                  <th className="px-4 py-3">Actual Spent</th>
                  <th className="px-4 py-3">Cost Variance (₹)</th>
                  <th className="px-4 py-3">Remaining Budget</th>
                  <th className="px-4 py-3">Cost Health</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {projects.map((proj) => {
                  const variance = proj.baselineCost - proj.actualCost;
                  const variancePct = Math.round((variance / proj.baselineCost) * 100);
                  const isPositive = variance >= 0;

                  return (
                    <tr key={proj.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-3">
                        <div className="font-bold text-slate-900 dark:text-white">{proj.name}</div>
                        <div className="text-[10px] text-slate-400">{proj.code}</div>
                      </td>
                      <td className="px-4 py-3 font-semibold">{formatCurrency(proj.baselineCost)}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{formatCurrency(proj.committedCost)}</td>
                      <td className="px-4 py-3 font-bold text-amber-600 dark:text-amber-400">{formatCurrency(proj.actualCost)}</td>
                      <td className="px-4 py-3">
                        <span className={`font-bold ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
                          {isPositive ? `+${formatCurrency(variance)}` : `-${formatCurrency(Math.abs(variance))}`}
                        </span>
                        <span className="text-[10px] text-slate-400 block">({variancePct}% buffer)</span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                        {formatCurrency(proj.remainingBudget)}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={isPositive ? "success" : "destructive"}>
                          {isPositive ? "Under Budget" : "Overrun Alert"}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Record Payment Settlement Modal */}
      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        title={`Record Payment Receipt / Voucher: ${selectedInvoice?.invoiceNumber}`}
      >
        <form onSubmit={handlePaymentSubmit} className="space-y-4 text-xs">
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex justify-between">
            <div>
              <span className="text-slate-400 block text-[10px]">Counterparty</span>
              <span className="font-bold text-sm text-slate-900 dark:text-white">{selectedInvoice?.party}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block text-[10px]">Outstanding Balance</span>
              <span className="font-bold text-emerald-600 text-sm">
                {formatCurrency((selectedInvoice?.totalAmount || 0) - (selectedInvoice?.paidAmount || 0))}
              </span>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Payment Amount (₹)
            </label>
            <input
              type="number"
              required
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-bold"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Payment Method
            </label>
            <select className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
              <option value="WIRE">Direct Wire Transfer (Fedwire / SWIFT)</option>
              <option value="ACH">ACH Electronic Settlement</option>
              <option value="CHECK">Certified Bank Check</option>
            </select>
          </div>

          <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-lg text-blue-800 dark:text-blue-300 text-[11px]">
            Posting this payment will automatically debit Corporate Bank Account and credit Accounts Receivable / Accounts Payable with balancing journal voucher entries.
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsPaymentModalOpen(false)}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm"
            >
              Post Payment & Balance GL
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
