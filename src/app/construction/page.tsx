"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatDate } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import {
  HardHat,
  Sun,
  Users,
  Wrench,
  ShieldCheck,
  AlertTriangle,
  Plus,
  CheckCircle2,
  Camera,
  Calendar,
} from "lucide-react";
import { DPRSeed } from "@/lib/db/mock-data";

export default function ConstructionPage() {
  const [dprs, setDprs] = useState(erpStore.getDPRs());
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New DPR form state
  const [reportDate, setReportDate] = useState("2026-11-26");
  const [weather, setWeather] = useState("Sunny & Clear");
  const [temperature, setTemperature] = useState("28°C");
  const [workersCount, setWorkersCount] = useState("184");
  const [equipmentCount, setEquipmentCount] = useState("5");
  const [workSummary, setWorkSummary] = useState("");
  const [activityName, setActivityName] = useState("");
  const [plannedQty, setPlannedQty] = useState("");
  const [completedQty, setCompletedQty] = useState("");
  const [unit, setUnit] = useState("m3");
  const [location, setLocation] = useState("Level 14 Slab");

  const handleCreateDPR = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workSummary) return;

    const newDPR = erpStore.addDPR({
      projectId: "proj-01",
      projectName: "Apex Commercial Tower - Phase 3: Structural",
      reportDate,
      weather,
      temperature,
      workersCount: parseInt(workersCount) || 184,
      equipmentCount: parseInt(equipmentCount) || 5,
      workSummary,
      delaysNotes: "No material or equipment delays recorded today.",
      safetyNotes: "100% PPE compliance; full edge fall protection harnesses inspected.",
      status: "APPROVED",
      submittedBy: "Rajesh Sharma (Lead Site Engineer)",
      activities: [
        {
          name: activityName || "Concrete Slab Casting M35",
          plannedQty: parseFloat(plannedQty) || 180,
          completedQty: parseFloat(completedQty) || 180,
          unit: unit || "m3",
          location: location || "Level 14 Grid C-F",
        },
      ],
    });

    setDprs([...erpStore.getDPRs()]);
    setIsModalOpen(false);
    setWorkSummary("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Site Operations & Daily Progress Reports (DPR)
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
              Shift Active
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Site log capturing workforce headcount, equipment telematics, material consumption, and HSE safety records.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Submit Daily Progress Report (DPR)</span>
        </button>
      </div>

      {/* Live Site Metrics Snapshot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-semibold">Active Site Manpower</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">184 Workers</span>
            <span className="text-[10px] text-emerald-600 font-semibold block mt-1">12 Subcontractor crews</span>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-600">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-semibold">Heavy Equipment Units</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">5 Units Active</span>
            <span className="text-[10px] text-blue-600 font-semibold block mt-1">2 Tower Cranes, 3 Excavators</span>
          </div>
          <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600">
            <Wrench className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-semibold">Lost-Time Injury (LTI)</span>
            <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">142 Days Free</span>
            <span className="text-[10px] text-slate-400 block mt-1">Zero major safety violations</span>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-semibold">Site Weather / Thermal</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">28°C Clear</span>
            <span className="text-[10px] text-slate-400 block mt-1">Wind speed: 8 km/h (Crane Safe)</span>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-500">
            <Sun className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* DPR Feed */}
      <div className="space-y-4">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
          Daily Log & Engineer Endorsements
        </h3>

        {dprs.map((dpr) => (
          <div
            key={dpr.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 gap-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold shrink-0">
                  <HardHat className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{dpr.projectName}</h4>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400 mt-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Report Date: {formatDate(dpr.reportDate)}</span>
                    <span>• Weather: {dpr.weather} ({dpr.temperature})</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={dpr.status === "APPROVED" ? "success" : "warning"}>
                  {dpr.status}
                </Badge>
                <span className="text-xs font-semibold text-slate-500">By: {dpr.submittedBy}</span>
              </div>
            </div>

            {/* Narrative Summary */}
            <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
              <strong>Executive Site Summary:</strong> {dpr.workSummary}
            </div>

            {/* Activities Table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                  <tr>
                    <th className="px-3 py-2">Activity / Task</th>
                    <th className="px-3 py-2">Location</th>
                    <th className="px-3 py-2">Planned Qty</th>
                    <th className="px-3 py-2">Actual Executed</th>
                    <th className="px-3 py-2">Variance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {dpr.activities.map((act, idx) => (
                    <tr key={idx}>
                      <td className="px-3 py-2 font-medium text-slate-900 dark:text-white">{act.name}</td>
                      <td className="px-3 py-2 text-slate-500">{act.location}</td>
                      <td className="px-3 py-2">{act.plannedQty} {act.unit}</td>
                      <td className="px-3 py-2 font-bold text-blue-600 dark:text-blue-400">{act.completedQty} {act.unit}</td>
                      <td className="px-3 py-2 text-emerald-600 font-semibold">
                        {act.completedQty >= act.plannedQty ? "Target Achieved" : `-${act.plannedQty - act.completedQty} ${act.unit}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Delays & HSE Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/40 dark:border-amber-900/40">
                <div className="font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1.5 mb-1 text-[11px]">
                  <AlertTriangle className="w-3.5 h-3.5" /> Site Obstacles / Delays
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">{dpr.delaysNotes}</div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/40 dark:border-emerald-900/40">
                <div className="font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 mb-1 text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5" /> HSE Safety & Compliance
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">{dpr.safetyNotes}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for DPR Submission */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Submit Daily Progress Report (DPR)">
        <form onSubmit={handleCreateDPR} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Report Date
              </label>
              <input
                type="date"
                required
                value={reportDate}
                onChange={(e) => setReportDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Weather & Temperature
              </label>
              <input
                type="text"
                value={weather}
                onChange={(e) => setWeather(e.target.value)}
                placeholder="Sunny 28°C"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Total Workers Count
              </label>
              <input
                type="number"
                value={workersCount}
                onChange={(e) => setWorkersCount(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Active Equipment Units
              </label>
              <input
                type="number"
                value={equipmentCount}
                onChange={(e) => setEquipmentCount(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Daily Executive Work Summary
            </label>
            <textarea
              required
              rows={3}
              value={workSummary}
              onChange={(e) => setWorkSummary(e.target.value)}
              placeholder="Detail concrete pours, rebar placement, inspections, formwork..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
            <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">Key Executed Activity</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
              <input
                type="text"
                placeholder="Activity name (e.g. Slab Pour)"
                value={activityName}
                onChange={(e) => setActivityName(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
              <input
                type="text"
                placeholder="Location (e.g. Level 14 Grid A)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="number"
                placeholder="Planned Qty"
                value={plannedQty}
                onChange={(e) => setPlannedQty(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
              <input
                type="number"
                placeholder="Completed Qty"
                value={completedQty}
                onChange={(e) => setCompletedQty(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
              <input
                type="text"
                placeholder="Unit (m3, tons)"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-slate-500" />
              <span className="text-slate-600 dark:text-slate-400">Attach Site Progress Photos</span>
            </div>
            <input type="file" multiple className="text-[11px] text-slate-500" />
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
              Submit DPR & Log Consumptions
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
