"use client";

import React from "react";
import {
  DollarSign,
  TrendingUp,
  Clock,
  ShieldCheck,
  AlertCircle,
  Users,
  Wrench,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  HardHat,
  Building,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { erpStore } from "@/lib/db/store";
import { formatCurrency, formatCompactCurrency } from "@/lib/utils";
import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const S_CURVE_DATA = [
  { month: "Jan", planned: 0.20, actual: 0.18 },
  { month: "Feb", planned: 0.45, actual: 0.41 },
  { month: "Mar", planned: 0.72, actual: 0.70 },
  { month: "Apr", planned: 1.00, actual: 0.98 },
  { month: "May", planned: 1.35, actual: 1.30 },
  { month: "Jun", planned: 1.60, actual: 1.42 },
  { month: "Jul", planned: 1.85, actual: null },
  { month: "Aug", planned: 2.08, actual: null },
  { month: "Sep", planned: 2.25, actual: null },
  { month: "Oct", planned: 2.38, actual: null },
  { month: "Nov", planned: 2.45, actual: null },
  { month: "Dec", planned: 2.50, actual: null },
];

export default function DashboardPage() {
  const projects = erpStore.getProjects();
  const activeProj = projects[0];
  const purchaseOrders = erpStore.getPurchaseOrders();
  const tenders = erpStore.getTenders();

  return (
    <div className="space-y-6">
      {/* Page Title & Status Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Executive Project Control Center
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
              Live Feed
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time multi-dimensional tracking across cost, schedule, safety, and supply chain.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Link
            href="/construction"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
          >
            <HardHat className="w-4 h-4" />
            <span>Site Daily Operations</span>
          </Link>
          <Link
            href="/reports"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all"
          >
            <span>Executive Reports</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Top 4 Primary KPI Cards (As seen in ConstructOS Reference UI) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Budget Spent"
          value={formatCompactCurrency(activeProj.actualCost)}
          subtitle={`64% utilized of ${formatCompactCurrency(activeProj.baselineCost)} baseline`}
          badgeText="On Track"
          badgeVariant="success"
          trend="up"
          trendText="1.04 CPI"
        />
        <StatCard
          title="Schedule Performance (SPI)"
          value={`${activeProj.spi} SPI`}
          subtitle="2 days behind baseline target"
          badgeText="-2 Days"
          badgeVariant="warning"
          trend="down"
          trendText="0.98 SPI"
        />
        <StatCard
          title="HSE Safety Record"
          value={`${activeProj.ltiDays} Days`}
          subtitle="Zero Lost-Time Injuries to date"
          badgeText="LTI Free"
          badgeVariant="success"
          trend="up"
          trendText="100% Audit"
        />
        <StatCard
          title="Pending Actions"
          value="12 Items"
          subtitle="7 RFIs • 5 Submittals pending"
          badgeText="SLA Risk"
          badgeVariant="danger"
          trend="down"
          trendText="3 Overdue"
        />
      </div>

      {/* Main Row: S-Curve Chart & Daily Site Operations Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cost vs Schedule S-Curve (2 Columns) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Cost vs. Schedule S-Curve (Earned Value Management)
                </h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                  +₹4.0 L Cost Savings
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Planned Value (PV) vs. Actual Cost of Work Performed (ACWP) (₹ Crores)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span className="text-slate-600 dark:text-slate-400">Planned Value (₹2.50 Cr)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="text-slate-600 dark:text-slate-400">Actual Cost ({formatCompactCurrency(activeProj.actualCost)})</span>
              </div>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={S_CURVE_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v} Cr`} tick={{ fontSize: 11, fill: "#64748B" }} />
                <Tooltip
                  formatter={(value: any) => [`₹${value} Cr`, ""]}
                  contentStyle={{
                    backgroundColor: "#0F172A",
                    borderColor: "#1E293B",
                    borderRadius: "0.75rem",
                    color: "#FFFFFF",
                    fontSize: "12px",
                  }}
                />
                <Area type="monotone" dataKey="planned" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorPlanned)" name="Planned Value" />
                <Area type="monotone" dataKey="actual" stroke="#F59E0B" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" name="Actual Cost" connectNulls={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <div>Schedule Status: <strong>Phase 3: Level 14 Structural Slab Pour</strong></div>
            <Link href="/projects" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1">
              <span>View Full WBS Breakdown</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Daily Site Operations Summary (1 Column) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Daily Site Operations
              </h3>
              <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                Today 14:30
              </span>
            </div>

            <div className="space-y-3">
              {/* Manpower */}
              <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/50 flex items-center justify-between">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">Manpower On-Site</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">12 Subcontractors • Peak Shift</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base font-bold text-amber-700 dark:text-amber-400">{activeProj.workersOnSite}</div>
                  <div className="text-[10px] text-slate-400">Workers</div>
                </div>
              </div>

              {/* Equipment */}
              <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-900/50 flex items-center justify-between">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">Active Equipment</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">2 Tower Cranes • 3 Excavators</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base font-bold text-blue-700 dark:text-blue-400">{activeProj.activeEquipment}</div>
                  <div className="text-[10px] text-slate-400">Units</div>
                </div>
              </div>

              {/* Safety Briefing */}
              <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/50 flex items-center justify-between">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">Morning Toolbox Talk</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Fall arrest harness protocol</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base font-bold text-emerald-700 dark:text-emerald-400">100%</div>
                  <div className="text-[10px] text-slate-400">Attendance</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Link
              href="/construction"
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              <span>Submit Today&apos;s Site Report</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Procurement & Bid Levelling Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Procurement & Bid Levelling Register
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active commercial packages, vendor comparisons, and purchase requisitions.
            </p>
          </div>
          <Link
            href="/procurement"
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>Open Procurement Hub</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">PO / Tender Reference</th>
                <th className="px-4 py-3">Package / Scope</th>
                <th className="px-4 py-3">Awarded Vendor / Client</th>
                <th className="px-4 py-3">Value</th>
                <th className="px-4 py-3">Due / Delivery Date</th>
                <th className="px-4 py-3">Workflow Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {purchaseOrders.map((po) => (
                <tr key={po.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="px-4 py-3 font-semibold text-blue-600 dark:text-blue-400">{po.poNumber}</td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{po.project}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{po.vendor}</td>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">{formatCurrency(po.totalAmount)}</td>
                  <td className="px-4 py-3 text-slate-500">{po.deliveryDate}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                      {po.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
