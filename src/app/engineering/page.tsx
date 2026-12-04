"use client";

import React, { useState } from "react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Hammer, FileText, Download, CheckCircle, Plus, Eye } from "lucide-react";

interface DrawingRecord {
  id: string;
  drawingNo: string;
  title: string;
  discipline: "STRUCTURAL" | "ARCHITECTURAL" | "MEP" | "CIVIL";
  currentRev: string;
  status: "APPROVED" | "FOR_APPROVAL" | "REJECTED";
  uploadedBy: string;
  approvalDate?: string;
  fileUrl: string;
}

const INITIAL_DRAWINGS: DrawingRecord[] = [
  {
    id: "drw-01",
    drawingNo: "DWG-STR-104",
    title: "Apex Tower Level 14-16 Floor Slab Reinforcement Details",
    discipline: "STRUCTURAL",
    currentRev: "R2",
    status: "APPROVED",
    uploadedBy: "Senior Structural Consultant (Arup)",
    approvalDate: "2026-11-15",
    fileUrl: "#",
  },
  {
    id: "drw-02",
    drawingNo: "DWG-ARC-201",
    title: "Podium External Curtain Wall Glazing Fixation Profile",
    discipline: "ARCHITECTURAL",
    currentRev: "R1",
    status: "FOR_APPROVAL",
    uploadedBy: "Lead Facade Architect",
    fileUrl: "#",
  },
  {
    id: "drw-03",
    drawingNo: "DWG-MEP-088",
    title: "Central Plant Chilled Water Header Schematics & BMS Sensors",
    discipline: "MEP",
    currentRev: "R0",
    status: "APPROVED",
    uploadedBy: "ThermaFlow Lead Engineer",
    approvalDate: "2026-11-02",
    fileUrl: "#",
  },
  {
    id: "drw-04",
    drawingNo: "DWG-CIV-042",
    title: "Viaduct Package 4 Pier Foundation 18 Bored Pile Reinforcement",
    discipline: "CIVIL",
    currentRev: "R3",
    status: "APPROVED",
    uploadedBy: "Geotechnical Structural Lead",
    approvalDate: "2026-11-20",
    fileUrl: "#",
  },
];

export default function EngineeringPage() {
  const [drawings, setDrawings] = useState(INITIAL_DRAWINGS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [drawingNo, setDrawingNo] = useState("");
  const [title, setTitle] = useState("");
  const [discipline, setDiscipline] = useState<DrawingRecord["discipline"]>("STRUCTURAL");
  const [currentRev, setCurrentRev] = useState("R0");

  const handleAddDrawing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawingNo || !title) return;

    const newDrw: DrawingRecord = {
      id: `drw-${Date.now()}`,
      drawingNo,
      title,
      discipline,
      currentRev,
      status: "FOR_APPROVAL",
      uploadedBy: "Sarah Jenkins (Project Director)",
      fileUrl: "#",
    };

    setDrawings([newDrw, ...drawings]);
    setIsModalOpen(false);
    setDrawingNo("");
    setTitle("");
  };

  const handleApprove = (id: string) => {
    setDrawings(
      drawings.map((d) =>
        d.id === id ? { ...d, status: "APPROVED", approvalDate: new Date().toISOString().split("T")[0] } : d
      )
    );
  };

  const columns: Column<DrawingRecord>[] = [
    {
      header: "Drawing Number",
      accessorKey: "drawingNo",
      cell: (row) => <span className="font-bold text-blue-600 dark:text-blue-400">{row.drawingNo}</span>,
    },
    {
      header: "Drawing Title & Specification",
      accessorKey: "title",
      cell: (row) => (
        <div>
          <div className="font-semibold text-slate-900 dark:text-white">{row.title}</div>
          <div className="text-[11px] text-slate-400">Authored by {row.uploadedBy}</div>
        </div>
      ),
    },
    {
      header: "Discipline",
      accessorKey: "discipline",
      cell: (row) => (
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          {row.discipline}
        </span>
      ),
    },
    {
      header: "Current Revision",
      accessorKey: "currentRev",
      cell: (row) => <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{row.currentRev}</span>,
    },
    {
      header: "Approval Status",
      accessorKey: "status",
      cell: (row) => (
        <Badge variant={row.status === "APPROVED" ? "success" : "warning"}>
          {row.status.replace("_", " ")}
        </Badge>
      ),
    },
    {
      header: "Action / Download",
      cell: (row) => (
        <div className="flex items-center gap-2">
          {row.status === "FOR_APPROVAL" && (
            <button
              onClick={() => handleApprove(row.id)}
              className="px-2 py-1 text-[10px] font-bold rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
            >
              Approve Rev
            </button>
          )}
          <button
            onClick={() => alert(`Downloading official stamped PDF transmittal for ${row.drawingNo} (${row.currentRev})`)}
            className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white"
            title="Download PDF Drawing"
          >
            <Download className="w-4 h-4" />
          </button>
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
            Engineering Drawings & Document Control
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Maintain strict revision control (R0, R1, R2), engineer approvals, and official transmittal packages.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Revision Drawing</span>
        </button>
      </div>

      {/* Drawings Table */}
      <DataTable
        columns={columns}
        data={drawings}
        searchKey="title"
        searchPlaceholder="Filter drawings by number, discipline, or title..."
        filename="Engineering_Drawings_Register"
      />

      {/* Upload Drawing Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Upload Stamped Engineering Drawing">
        <form onSubmit={handleAddDrawing} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Drawing Number
              </label>
              <input
                type="text"
                required
                value={drawingNo}
                onChange={(e) => setDrawingNo(e.target.value)}
                placeholder="e.g. DWG-STR-105"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Discipline
              </label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value="STRUCTURAL">STRUCTURAL</option>
                <option value="ARCHITECTURAL">ARCHITECTURAL</option>
                <option value="MEP">MEP</option>
                <option value="CIVIL">CIVIL</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Drawing Title / Scope
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Roof Trusses Structural Welded Connections"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Revision Tag
              </label>
              <input
                type="text"
                required
                value={currentRev}
                onChange={(e) => setCurrentRev(e.target.value)}
                placeholder="R0"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Attach Drawing File (.PDF / .DWG)
              </label>
              <input
                type="file"
                className="w-full text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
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
              Upload & Submit for Review
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
