"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import {
  Boxes,
  Warehouse,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Plus,
  Send,
  CheckCircle,
  Truck,
} from "lucide-react";
import { MaterialSeed } from "@/lib/db/mock-data";

export default function InventoryPage() {
  const [materials, setMaterials] = useState(erpStore.getMaterials());
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [isGRNModalOpen, setIsGRNModalOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialSeed | null>(null);

  // Form states for Material Issuance
  const [issueQty, setIssueQty] = useState("");
  const [issuedTo, setIssuedTo] = useState("");
  const [purpose, setPurpose] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Form states for GRN
  const [receivedQty, setReceivedQty] = useState("");
  const [acceptedQty, setAcceptedQty] = useState("");
  const [rejectedQty, setRejectedQty] = useState("0");

  const categories = [
    "Structural Materials",
    "Finishing Materials",
    "MEP",
    "Chemicals & Sealants",
  ];

  const handleOpenIssue = (mat: MaterialSeed) => {
    setSelectedMaterial(mat);
    setIssueQty("");
    setIssuedTo("Apex Civil Foreman");
    setPurpose("Level 14 Slab Concreting & Tying");
    setErrorMessage("");
    setIsIssueModalOpen(true);
  };

  const handleOpenGRN = (mat: MaterialSeed) => {
    setSelectedMaterial(mat);
    setReceivedQty("");
    setAcceptedQty("");
    setRejectedQty("0");
    setIsGRNModalOpen(true);
  };

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMaterial || !issueQty) return;

    try {
      erpStore.issueMaterial(
        selectedMaterial.id,
        parseFloat(issueQty),
        purpose,
        issuedTo
      );
      setMaterials([...erpStore.getMaterials()]);
      setIsIssueModalOpen(false);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to issue stock");
    }
  };

  const handleGRNSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMaterial || !acceptedQty) return;

    erpStore.receiveGRN(
      selectedMaterial.id,
      parseFloat(receivedQty || acceptedQty),
      parseFloat(acceptedQty),
      parseFloat(rejectedQty || "0")
    );
    setMaterials([...erpStore.getMaterials()]);
    setIsGRNModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Quantity Take Off & Inventory Control
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
              Live Stock Ledger
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time material inventory across Site Warehouses, Central Yards, and automated shortage reorder alerts.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 font-bold text-xs border border-blue-200 dark:border-blue-800">
            3 Warehouses Active
          </span>
        </div>
      </div>

      {/* Categorized Material Cards (Directly matching Image 3 "CONSTRUCT" Quantity Take Off Layout) */}
      <div className="space-y-6">
        {categories.map((cat) => {
          const items = materials.filter((m) => m.category === cat);
          if (items.length === 0) return null;

          return (
            <div key={cat} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                    {cat}
                  </h3>
                  <span className="text-xs text-slate-400">({items.length} SKUs)</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((mat) => {
                  const isLow = mat.availableStock <= mat.reorderLevel;
                  const percentUtilized = Math.min(
                    100,
                    Math.round((mat.reservedStock / (mat.stockInHand || 1)) * 100)
                  );

                  return (
                    <div
                      key={mat.id}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs hover:border-blue-300 dark:hover:border-blue-800 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-[10px] font-mono text-slate-400 block">{mat.code}</span>
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5 line-clamp-1">
                              {mat.name}
                            </h4>
                          </div>
                          {isLow ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
                              <AlertTriangle className="w-3 h-3" /> Reorder Alert
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                              Optimal
                            </span>
                          )}
                        </div>

                        {/* Stock Quantities */}
                        <div className="mt-4 flex items-baseline justify-between">
                          <div>
                            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Available Stock</span>
                            <div className="text-2xl font-black text-slate-900 dark:text-white">
                              {mat.availableStock.toLocaleString()} <span className="text-xs font-semibold text-slate-500">{mat.unit}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 block">Unit Cost</span>
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                              {formatCurrency(mat.unitCost)}
                            </span>
                          </div>
                        </div>

                        {/* Reservation Bar */}
                        <div className="mt-3 space-y-1">
                          <div className="flex justify-between text-[11px] text-slate-500">
                            <span>Reserved on site ({mat.reservedStock} {mat.unit})</span>
                            <span className="font-semibold">{percentUtilized}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-amber-500 rounded-full"
                              style={{ width: `${percentUtilized}%` }}
                            />
                          </div>
                        </div>

                        <div className="mt-2 text-[10px] text-slate-400 flex items-center justify-between">
                          <span>Store: {mat.warehouse}</span>
                          <span>Reorder Threshold: {mat.reorderLevel} {mat.unit}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleOpenIssue(mat)}
                          className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-1 shadow-xs transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Issue to Site</span>
                        </button>
                        <button
                          onClick={() => handleOpenGRN(mat)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold text-xs flex items-center justify-center gap-1 transition-colors"
                        >
                          <Truck className="w-3.5 h-3.5" />
                          <span>Receive (GRN)</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Material Issuance Modal */}
      <Modal
        isOpen={isIssueModalOpen}
        onClose={() => setIsIssueModalOpen(false)}
        title={`Issue Material to Site: ${selectedMaterial?.name}`}
      >
        <form onSubmit={handleIssueSubmit} className="space-y-4 text-xs">
          {errorMessage && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 font-medium">
              {errorMessage}
            </div>
          )}

          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex justify-between">
            <div>
              <span className="text-slate-400 block text-[10px]">Current Available</span>
              <span className="font-bold text-sm text-slate-900 dark:text-white">
                {selectedMaterial?.availableStock} {selectedMaterial?.unit}
              </span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block text-[10px]">Warehouse Location</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {selectedMaterial?.warehouse}
              </span>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Quantity to Issue ({selectedMaterial?.unit})
            </label>
            <input
              type="number"
              required
              max={selectedMaterial?.availableStock}
              value={issueQty}
              onChange={(e) => setIssueQty(e.target.value)}
              placeholder="Enter quantity"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Issued To (Foreman / Subcontractor)
            </label>
            <input
              type="text"
              required
              value={issuedTo}
              onChange={(e) => setIssuedTo(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Site Purpose / Activity Code
            </label>
            <input
              type="text"
              required
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsIssueModalOpen(false)}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm"
            >
              Confirm Site Issuance
            </button>
          </div>
        </form>
      </Modal>

      {/* Goods Receipt Note (GRN) Modal */}
      <Modal
        isOpen={isGRNModalOpen}
        onClose={() => setIsGRNModalOpen(false)}
        title={`Goods Receipt Note (GRN): ${selectedMaterial?.name}`}
      >
        <form onSubmit={handleGRNSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Accepted Quantity ({selectedMaterial?.unit})
              </label>
              <input
                type="number"
                required
                value={acceptedQty}
                onChange={(e) => setAcceptedQty(e.target.value)}
                placeholder="Passed inspection"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Rejected Quantity ({selectedMaterial?.unit})
              </label>
              <input
                type="number"
                value={rejectedQty}
                onChange={(e) => setRejectedQty(e.target.value)}
                placeholder="Damaged / Failed QC"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[11px]">
            Quality Inspection Certificate will be attached and stock ledger will be updated immediately upon confirmation.
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsGRNModalOpen(false)}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm"
            >
              Verify & Receive into Stock
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
