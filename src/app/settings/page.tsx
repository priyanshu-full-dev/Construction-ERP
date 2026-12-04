"use client";

import React, { useState } from "react";
import { ROLE_PERMISSIONS, RoleName, ModuleName } from "@/lib/permissions/rbac";
import { useApp } from "@/components/layout/app-shell";
import { ShieldCheck, UserCheck, Lock, Check, X } from "lucide-react";

export default function SettingsPage() {
  const { currentRole, setCurrentRole } = useApp();
  const [selectedInspectRole, setSelectedInspectRole] = useState<RoleName>(currentRole);

  const roles = Object.keys(ROLE_PERMISSIONS) as RoleName[];
  const modules: ModuleName[] = [
    "overview",
    "tenders",
    "estimation",
    "contracts",
    "projects",
    "engineering",
    "procurement",
    "inventory",
    "construction",
    "finance",
    "reports",
    "handover",
    "settings",
  ];

  const actions = ["view", "create", "edit", "delete", "approve", "export"] as const;

  const currentRoleMatrix = ROLE_PERMISSIONS[selectedInspectRole];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Organization Governance & RBAC Permission Matrix
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
              14 Enterprise Roles
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Enforces strict server-side and client-side permissions across every module and financial workflow.
          </p>
        </div>
      </div>

      {/* Role Selector */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Inspect Role Permission Matrix
            </h3>
            <p className="text-xs text-slate-500">
              Select any role to view its granted action rights across all 13 ERP business modules.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Inspecting Role:</span>
            <select
              value={selectedInspectRole}
              onChange={(e) => setSelectedInspectRole(e.target.value as RoleName)}
              className="text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">ERP Business Module</th>
                {actions.map((act) => (
                  <th key={act} className="px-4 py-3 text-center uppercase">
                    {act}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {modules.map((mod) => {
                const granted = currentRoleMatrix[mod] || [];
                return (
                  <tr key={mod} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-bold uppercase text-slate-900 dark:text-white">
                      {mod}
                    </td>
                    {actions.map((act) => {
                      const hasRight = granted.includes(act);
                      return (
                        <td key={act} className="px-4 py-3 text-center">
                          {hasRight ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600">
                              <X className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
