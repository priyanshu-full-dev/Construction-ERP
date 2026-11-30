"use client";

import React, { useState } from "react";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Wrench, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface EquipmentRecord {
  id: string;
  assetNumber: string;
  name: string;
  type: string;
  project: string;
  status: "OPERATIONAL" | "MAINTENANCE" | "IDLE";
  hoursOperated: number;
  lastService: string;
  nextService: string;
}

const INITIAL_EQUIPMENT: EquipmentRecord[] = [
  {
    id: "eq-01",
    assetNumber: "EQP-CRN-01",
    name: "Tower Crane TC-01 (Liebherr 280 EC-H)",
    type: "CRANE",
    project: "Apex Commercial Tower",
    status: "OPERATIONAL",
    hoursOperated: 1420,
    lastService: "2026-11-01",
    nextService: "2026-12-01",
  },
  {
    id: "eq-02",
    assetNumber: "EQP-EXC-04",
    name: "Crawler Hydraulic Excavator CAT 336",
    type: "EXCAVATOR",
    project: "Apex Commercial Tower",
    status: "OPERATIONAL",
    hoursOperated: 2850,
    lastService: "2026-10-15",
    nextService: "2026-12-15",
  },
  {
    id: "eq-03",
    assetNumber: "EQP-PMP-02",
    name: "Schwing Stetter Concrete Boom Pump (36m)",
    type: "PUMP",
    project: "Metro Transit Viaduct Package 4",
    status: "MAINTENANCE",
    hoursOperated: 980,
    lastService: "2026-11-20",
    nextService: "2026-11-28",
  },
  {
    id: "eq-04",
    assetNumber: "EQP-GEN-08",
    name: "Silent Diesel Generator 500 kVA Cummins",
    type: "GENERATOR",
    project: "Apex Commercial Tower",
    status: "OPERATIONAL",
    hoursOperated: 3400,
    lastService: "2026-11-10",
    nextService: "2027-01-10",
  },
];

export default function EquipmentPage() {
  const [equipment] = useState(INITIAL_EQUIPMENT);

  const columns: Column<EquipmentRecord>[] = [
    {
      header: "Asset Tag",
      accessorKey: "assetNumber",
      cell: (row) => <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{row.assetNumber}</span>,
    },
    {
      header: "Equipment Name & Model",
      accessorKey: "name",
      cell: (row) => <span className="font-semibold text-slate-900 dark:text-white">{row.name}</span>,
    },
    {
      header: "Assigned Project",
      accessorKey: "project",
    },
    {
      header: "Engine Run Hours",
      accessorKey: "hoursOperated",
      cell: (row) => <span>{row.hoursOperated.toLocaleString()} hrs</span>,
    },
    {
      header: "Next Scheduled Service",
      accessorKey: "nextService",
      cell: (row) => formatDate(row.nextService),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (row) => (
        <Badge variant={row.status === "OPERATIONAL" ? "success" : "warning"}>
          {row.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Heavy Equipment Fleet & Telematics Roster
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track crane mobilizations, excavator hours, preventive service intervals, and site equipment allocation.
          </p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={equipment}
        searchKey="name"
        searchPlaceholder="Filter equipment by asset code or name..."
        filename="Equipment_Roster"
      />
    </div>
  );
}
