"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Plus, FileText, CheckCircle, Clock } from "lucide-react";
import { TenderSeed } from "@/lib/db/mock-data";

export default function TendersPage() {
  const [tenders, setTenders] = useState(erpStore.getTenders());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [estimatedValue, setEstimatedValue] = useState("");
  const [bidAmount, setBidAmount] = useState("");
  const [submissionDeadline, setSubmissionDeadline] = useState("2027-01-31");
  const [location, setLocation] = useState("");

  const handleCreateTender = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !client || !estimatedValue) return;

    const newT = erpStore.addTender({
      title,
      client,
      estimatedValue: parseFloat(estimatedValue),
      bidAmount: bidAmount ? parseFloat(bidAmount) : parseFloat(estimatedValue) * 0.98,
      submissionDeadline,
      status: "BID_PREPARATION",
      eligibilityNotes: "Prequalified Tier-1 General Contractor",
      location: location || "Metro Regional Zone",
    });

    setTenders([...erpStore.getTenders()]);
    setIsModalOpen(false);
    setTitle("");
    setClient("");
    setEstimatedValue("");
    setBidAmount("");
  };

  const handleStatusChange = (id: string, newStatus: TenderSeed["status"]) => {
    erpStore.updateTenderStatus(id, newStatus);
    setTenders([...erpStore.getTenders()]);
  };

  const columns: Column<TenderSeed>[] = [
    {
      header: "Reference No",
      accessorKey: "referenceNo",
      cell: (row) => (
        <span className="font-bold text-blue-600 dark:text-blue-400">
          {row.referenceNo}
        </span>
      ),
    },
    {
      header: "Tender Title & Scope",
      accessorKey: "title",
      cell: (row) => (
        <div>
          <div className="font-semibold text-slate-900 dark:text-white">{row.title}</div>
          <div className="text-[11px] text-slate-400">{row.location}</div>
        </div>
      ),
    },
    {
      header: "Client Authority",
      accessorKey: "client",
    },
    {
      header: "Estimated Value",
      accessorKey: "estimatedValue",
      cell: (row) => (
        <span className="font-medium text-slate-700 dark:text-slate-300">
          {formatCurrency(row.estimatedValue)}
        </span>
      ),
    },
    {
      header: "Our Bid Amount",
      accessorKey: "bidAmount",
      cell: (row) => (
        <span className="font-bold text-slate-900 dark:text-white">
          {formatCurrency(row.bidAmount)}
        </span>
      ),
    },
    {
      header: "Submission Due",
      accessorKey: "submissionDeadline",
      cell: (row) => formatDate(row.submissionDeadline),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (row) => {
        const variants: Record<string, "success" | "warning" | "destructive" | "default" | "secondary"> = {
          AWARDED: "success",
          UNDER_EVALUATION: "warning",
          BID_PREPARATION: "default",
          SUBMITTED: "secondary",
          REJECTED: "destructive",
        };
        return <Badge variant={variants[row.status] || "default"}>{row.status.replace("_", " ")}</Badge>;
      },
    },
    {
      header: "Actions",
      cell: (row) => (
        <div className="flex items-center gap-1.5">
          {row.status === "BID_PREPARATION" && (
            <button
              onClick={() => handleStatusChange(row.id, "SUBMITTED")}
              className="px-2 py-1 text-[10px] font-bold rounded bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 hover:bg-blue-100"
            >
              Submit Bid
            </button>
          )}
          {row.status === "UNDER_EVALUATION" && (
            <button
              onClick={() => handleStatusChange(row.id, "AWARDED")}
              className="px-2 py-1 text-[10px] font-bold rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 hover:bg-emerald-100"
            >
              Mark Awarded
            </button>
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
            Tender & Bid Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track bidding opportunities, statutory pre-qualifications, and contract awards.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Tender</span>
        </button>
      </div>

      {/* DataTable */}
      <DataTable
        columns={columns}
        data={tenders}
        searchKey="title"
        searchPlaceholder="Search tenders by title, client or ref..."
        filename="Tenders_Register"
      />

      {/* Create Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register Tender Opportunity">
        <form onSubmit={handleCreateTender} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Tender Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Northern Arterial Highway Phase 2"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Client / Authority Name
            </label>
            <input
              type="text"
              required
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="e.g. Ministry of Urban Infrastructure"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Estimated Value (₹)
              </label>
              <input
                type="number"
                required
                value={estimatedValue}
                onChange={(e) => setEstimatedValue(e.target.value)}
                placeholder="45000000"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Our Bid Amount (₹)
              </label>
              <input
                type="number"
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                placeholder="44100000"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Submission Deadline
              </label>
              <input
                type="date"
                required
                value={submissionDeadline}
                onChange={(e) => setSubmissionDeadline(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Metro Core Sector 9"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm"
            >
              Save & Register Tender
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
