"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency, formatCompactCurrency } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/ui/stat-card";
import {
  DollarSign,
  TrendingUp,
  BarChart3,
  Layers,
  Building,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Filter,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface BudgetLineItem {
  id: string;
  category: string;
  projectCode: string;
  projectName: string;
  originalBudget: number;
  variations: number;
  revisedBudget: number;
  committedCost: number;
  actualCost: number;
  forecastCost: number;
  varianceAmount: number;
  variancePercent: number;
  health: "UNDER_BUDGET" | "ON_TRACK" | "OVERRUN_RISK";
}

const BUDGET_BREAKDOWN_DATA: BudgetLineItem[] = [
  {
    id: "bl-01",
    category: "Substructure & Deep Foundation",
    projectCode: "PRJ-2026-001",
    projectName: "Apex Commercial Tower",
    originalBudget: 4500000,
    variations: 145000,
    revisedBudget: 4645000,
    committedCost: 4600000,
    actualCost: 4450000,
    forecastCost: 4600000,
    varianceAmount: 195000,
    variancePercent: 4.2,
    health: "UNDER_BUDGET",
  },
  {
    id: "bl-02",
    category: "Superstructure Concrete & Steel Frame",
    projectCode: "PRJ-2026-001",
    projectName: "Apex Commercial Tower",
    originalBudget: 8500000,
    variations: 0,
    revisedBudget: 8500000,
    committedCost: 2400000,
    actualCost: 5900000,
    forecastCost: 8350000,
    varianceAmount: 2600000,
    variancePercent: 30.5,
    health: "ON_TRACK",
  },
  {
    id: "bl-03",
    category: "Glass Curtain Wall & Facade Envelope",
    projectCode: "PRJ-2026-001",
    projectName: "Apex Commercial Tower",
    originalBudget: 3500000,
    variations: 0,
    revisedBudget: 3500000,
    committedCost: 1100000,
    actualCost: 1450000,
    forecastCost: 3500000,
    varianceAmount: 2050000,
    variancePercent: 58.5,
    health: "UNDER_BUDGET",
  },
  {
    id: "bl-04",
    category: "MEP (HVAC, Electrical & Fire Protection)",
    projectCode: "PRJ-2026-001",
    projectName: "Apex Commercial Tower",
    originalBudget: 3800000,
    variations: 0,
    revisedBudget: 3800000,
    committedCost: 850000,
    actualCost: 1600000,
    forecastCost: 3850000,
    varianceAmount: 2200000,
    variancePercent: 57.8,
    health: "ON_TRACK",
  },
  {
    id: "bl-05",
    category: "Viaduct Elevated Piling & Pier Works",
    projectCode: "PRJ-2026-002",
    projectName: "Metro Transit Viaduct Package 4",
    originalBudget: 22000000,
    variations: 320000,
    revisedBudget: 22320000,
    committedCost: 3200000,
    actualCost: 18400000,
    forecastCost: 22400000,
    varianceAmount: 3920000,
    variancePercent: 17.5,
    health: "ON_TRACK",
  },
  {
    id: "bl-06",
    category: "Precast Concrete Girder Launching",
    projectCode: "PRJ-2026-002",
    projectName: "Metro Transit Viaduct Package 4",
    originalBudget: 15000000,
    variations: 0,
    revisedBudget: 15000000,
    committedCost: 2900000,
    actualCost: 12200000,
    forecastCost: 15150000,
    varianceAmount: 2800000,
    variancePercent: 18.6,
    health: "ON_TRACK",
  },
  {
    id: "bl-07",
    category: "Cold Storage Insulation & Heavy Logistics Racks",
    projectCode: "PRJ-2026-003",
    projectName: "Harbor Logistics Hub",
    originalBudget: 9500000,
    variations: 0,
    revisedBudget: 9500000,
    committedCost: 3100000,
    actualCost: 3800000,
    forecastCost: 9600000,
    varianceAmount: 5700000,
    variancePercent: 60.0,
    health: "UNDER_BUDGET",
  },
  {
    id: "bl-08",
    category: "Pediatric Cleanrooms & Medical Gas Infrastructure",
    projectCode: "PRJ-2026-004",
    projectName: "Civic Hospital Pediatric Wing",
    originalBudget: 16000000,
    variations: 0,
    revisedBudget: 16000000,
    committedCost: 950000,
    actualCost: 15400000,
    forecastCost: 16200000,
    varianceAmount: 600000,
    variancePercent: 3.75,
    health: "OVERRUN_RISK",
  },
];

const CATEGORY_COMPARISON_CHART = [
  { name: "Substructure", Budget: 46.45, Spent: 44.50 },
  { name: "Superstructure", Budget: 85.00, Spent: 59.00 },
  { name: "Envelope & Facade", Budget: 35.00, Spent: 14.50 },
  { name: "MEP Systems", Budget: 38.00, Spent: 16.00 },
  { name: "Viaduct Piling", Budget: 223.20, Spent: 184.00 },
  { name: "Precast Girders", Budget: 150.00, Spent: 122.00 },
  { name: "Logistics Hub", Budget: 95.00, Spent: 38.00 },
  { name: "Medical Cleanrooms", Budget: 160.00, Spent: 154.00 },
];

export default function BudgetVariancePage() {
  const projects = erpStore.getProjects();
  const [selectedProject, setSelectedProject] = useState<string>("ALL");

  const filteredBudgetItems =
    selectedProject === "ALL"
      ? BUDGET_BREAKDOWN_DATA
      : BUDGET_BREAKDOWN_DATA.filter(
          (b) => b.projectCode === selectedProject
        );

  const totalOriginal = filteredBudgetItems.reduce(
    (sum, b) => sum + b.originalBudget,
    0
  );
  const totalRevised = filteredBudgetItems.reduce(
    (sum, b) => sum + b.revisedBudget,
    0
  );
  const totalCommitted = filteredBudgetItems.reduce(
    (sum, b) => sum + b.committedCost,
    0
  );
  const totalActual = filteredBudgetItems.reduce(
    (sum, b) => sum + b.actualCost,
    0
  );
  const totalVariance = totalRevised - totalActual;
  const variancePercentage =
    totalRevised > 0 ? Math.round((totalVariance / totalRevised) * 100) : 0;

  const columns: Column<BudgetLineItem>[] = [
    {
      header: "Cost Category / Work Package",
      accessorKey: "category",
      cell: (row) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white">
            {row.category}
          </div>
          <div className="text-[11px] text-slate-400">
            {row.projectName} ({row.projectCode})
          </div>
        </div>
      ),
    },
    {
      header: "Approved Budget",
      accessorKey: "revisedBudget",
      cell: (row) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white">
            {formatCurrency(row.revisedBudget)}
          </span>
          {row.variations > 0 && (
            <span className="text-[10px] text-amber-600 block">
              (+{formatCurrency(row.variations)} var)
            </span>
          )}
        </div>
      ),
    },
    {
      header: "Committed POs",
      accessorKey: "committedCost",
      cell: (row) => (
        <span className="text-slate-600 dark:text-slate-400 font-medium">
          {formatCurrency(row.committedCost)}
        </span>
      ),
    },
    {
      header: "Actual Cost (ACWP)",
      accessorKey: "actualCost",
      cell: (row) => (
        <span className="font-bold text-amber-600 dark:text-amber-400">
          {formatCurrency(row.actualCost)}
        </span>
      ),
    },
    {
      header: "Cost Variance (Budget - Actual)",
      accessorKey: "varianceAmount",
      cell: (row) => {
        const isPositive = row.varianceAmount >= 0;
        return (
          <div>
            <span
              className={`font-bold ${
                isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600"
              }`}
            >
              {isPositive
                ? `+${formatCurrency(row.varianceAmount)}`
                : `-${formatCurrency(Math.abs(row.varianceAmount))}`}
            </span>
            <span className="text-[10px] text-slate-400 block">
              {row.variancePercent}% remaining
            </span>
          </div>
        );
      },
    },
    {
      header: "Forecast at Completion (EAC)",
      accessorKey: "forecastCost",
      cell: (row) => (
        <span className="font-mono text-slate-700 dark:text-slate-300 font-semibold">
          {formatCurrency(row.forecastCost)}
        </span>
      ),
    },
    {
      header: "Health Status",
      accessorKey: "health",
      cell: (row) => {
        const variants: Record<string, "success" | "warning" | "destructive"> = {
          UNDER_BUDGET: "success",
          ON_TRACK: "warning",
          OVERRUN_RISK: "destructive",
        };
        const labels: Record<string, string> = {
          UNDER_BUDGET: "Under Budget",
          ON_TRACK: "On Target",
          OVERRUN_RISK: "Overrun Alert",
        };
        return (
          <Badge variant={variants[row.health] || "default"}>
            {labels[row.health] || row.health}
          </Badge>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Project Budget vs. Actual Expenditure Analysis
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              EVM Formula: Variance = Budget - Actual Cost
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time multi-project cost governance, committed purchase order liabilities, and forecast at completion.
          </p>
        </div>

        {/* Project Selector Filter */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 w-full sm:w-auto min-w-0">
            <Building className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <select
              aria-label="Filter by Project"
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="text-xs font-bold bg-transparent border-0 p-0 text-slate-900 dark:text-white focus:ring-0 cursor-pointer w-full sm:max-w-xs truncate"
            >
              <option value="ALL">All Consolidated Projects</option>
              {projects.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.code}: {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Approved Budget"
          value={formatCompactCurrency(totalRevised)}
          subtitle="Baseline + approved variation orders"
          badgeText="Authorized"
          badgeVariant="neutral"
          icon={DollarSign}
        />
        <StatCard
          title="Actual Incurred Spend"
          value={formatCompactCurrency(totalActual)}
          subtitle={`${Math.round((totalActual / (totalRevised || 1)) * 100)}% of total allocation utilized`}
          badgeText="Spent"
          badgeVariant="warning"
          icon={BarChart3}
        />
        <StatCard
          title="Committed PO Liabilities"
          value={formatCompactCurrency(totalCommitted)}
          subtitle="Issued purchase orders & contracts"
          badgeText="Committed"
          badgeVariant="neutral"
          icon={Layers}
        />
        <StatCard
          title="Net Favorable Variance"
          value={`+${formatCompactCurrency(totalVariance)}`}
          subtitle={`${variancePercentage}% cumulative buffer remaining`}
          badgeText="Healthy Buffer"
          badgeVariant="success"
          trend="up"
          trendText={`${variancePercentage}% Buffer`}
        />
      </div>

      {/* Recharts Budget vs Spend Visualizer */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Work Package Cost Comparison (₹ Lakhs)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Allocated Approved Budget vs Actual Incurred Expenditure per construction package
            </p>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={CATEGORY_COMPARISON_CHART}
              margin={{ top: 10, right: 10, left: -10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10, fill: "#64748B" }}
                angle={-15}
                textAnchor="end"
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `₹${v}L`}
                tick={{ fontSize: 11, fill: "#64748B" }}
              />
              <Tooltip
                formatter={(val: any) => [`₹${val} Lakhs`, ""]}
                contentStyle={{
                  backgroundColor: "#0F172A",
                  borderColor: "#1E293B",
                  borderRadius: "0.75rem",
                  color: "#FFFFFF",
                  fontSize: "12px",
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
              />
              <Bar dataKey="Budget" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Approved Budget (₹ Lakhs)" />
              <Bar dataKey="Spent" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Actual Spent (₹ Lakhs)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Budget Lines DataTable */}
      <DataTable
        columns={columns}
        data={filteredBudgetItems}
        searchKey="category"
        searchPlaceholder="Filter budget lines by package or project name..."
        filename="Budget_vs_Actual_Variance"
      />
    </div>
  );
}
