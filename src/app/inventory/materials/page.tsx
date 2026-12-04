"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { StatCard } from "@/components/ui/stat-card";
import {
  Boxes,
  Plus,
  AlertTriangle,
  Warehouse,
  DollarSign,
  Tag,
  CheckCircle2,
  Filter,
} from "lucide-react";
import { MaterialSeed } from "@/lib/db/mock-data";

export default function MaterialCatalogPage() {
  const [materials, setMaterials] = useState(erpStore.getMaterials());
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states for new Material SKU
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Structural Materials");
  const [unit, setUnit] = useState("Bags");
  const [unitCost, setUnitCost] = useState("");
  const [reorderLevel, setReorderLevel] = useState("100");
  const [stockInHand, setStockInHand] = useState("500");
  const [warehouse, setWarehouse] = useState("Site Warehouse A");

  const categories = [
    "ALL",
    "Structural Materials",
    "Finishing Materials",
    "MEP",
    "Chemicals & Sealants",
  ];

  const filteredMaterials =
    selectedCategory === "ALL"
      ? materials
      : materials.filter((m) => m.category === selectedCategory);

  const totalSKUs = materials.length;
  const totalValuation = materials.reduce(
    (sum, m) => sum + m.stockInHand * m.unitCost,
    0
  );
  const lowStockCount = materials.filter(
    (m) => m.availableStock <= m.reorderLevel
  ).length;

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !unitCost) return;

    const autoCode =
      code ||
      `MAT-${category.substring(0, 3).toUpperCase()}-${String(
        materials.length + 1
      ).padStart(2, "0")}`;

    const costNum = parseFloat(unitCost) || 0;
    const stockNum = parseFloat(stockInHand) || 0;
    const reorderNum = parseFloat(reorderLevel) || 50;

    erpStore.addMaterial({
      code: autoCode,
      name,
      category,
      unit,
      unitCost: costNum,
      reorderLevel: reorderNum,
      stockInHand: stockNum,
      reservedStock: 0,
      availableStock: stockNum,
      warehouse,
    });

    setMaterials([...erpStore.getMaterials()]);
    setIsAddModalOpen(false);
    setCode("");
    setName("");
    setUnitCost("");
    setStockInHand("500");
  };

  const columns: Column<MaterialSeed>[] = [
    {
      header: "SKU / Code",
      accessorKey: "code",
      cell: (row) => (
        <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
          {row.code}
        </span>
      ),
    },
    {
      header: "Material Name & Specification",
      accessorKey: "name",
      cell: (row) => (
        <div>
          <div className="font-bold text-slate-900 dark:text-white">
            {row.name}
          </div>
          <div className="text-[11px] text-slate-400">
            Assigned Yard: {row.warehouse}
          </div>
        </div>
      ),
    },
    {
      header: "Cost Category",
      accessorKey: "category",
      cell: (row) => {
        const colors: Record<string, string> = {
          "Structural Materials":
            "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 border-blue-200 dark:border-blue-800",
          "Finishing Materials":
            "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border-amber-200 dark:border-amber-800",
          MEP: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-400 border-purple-200 dark:border-purple-800",
          "Chemicals & Sealants":
            "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800",
        };
        return (
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
              colors[row.category] ||
              "bg-slate-100 text-slate-700 border-slate-200"
            }`}
          >
            {row.category}
          </span>
        );
      },
    },
    {
      header: "UOM",
      accessorKey: "unit",
      cell: (row) => (
        <span className="font-semibold text-slate-700 dark:text-slate-300">
          {row.unit}
        </span>
      ),
    },
    {
      header: "Standard Rate",
      accessorKey: "unitCost",
      cell: (row) => (
        <span className="font-bold text-slate-900 dark:text-white">
          {formatCurrency(row.unitCost)}
        </span>
      ),
    },
    {
      header: "Stock In Hand",
      accessorKey: "stockInHand",
      cell: (row) => (
        <div>
          <span className="font-bold text-slate-800 dark:text-slate-200">
            {row.stockInHand.toLocaleString()} {row.unit}
          </span>
          <span className="text-[10px] text-slate-400 block">
            Valuation: {formatCurrency(row.stockInHand * row.unitCost)}
          </span>
        </div>
      ),
    },
    {
      header: "Reorder Trigger",
      accessorKey: "reorderLevel",
      cell: (row) => (
        <span className="text-slate-600 dark:text-slate-400">
          {row.reorderLevel.toLocaleString()} {row.unit}
        </span>
      ),
    },
    {
      header: "Inventory Status",
      cell: (row) => {
        const isLow = row.availableStock <= row.reorderLevel;
        return isLow ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
            <AlertTriangle className="w-3 h-3" /> Low Stock ({row.availableStock})
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3 h-3" /> In Stock ({row.availableStock})
          </span>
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
              Material Catalog & Item Master Directory
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
              Active Registry
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Enterprise SKU master directory, standardized unit costs, safety reorder thresholds, and warehouse assignments.
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Material SKU</span>
        </button>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Catalog SKUs"
          value={totalSKUs.toString()}
          subtitle="All active procurement items"
          badgeText="Active"
          badgeVariant="success"
          icon={Boxes}
        />
        <StatCard
          title="Total Inventory Valuation"
          value={formatCurrency(totalValuation)}
          subtitle="Cumulative stock asset value"
          badgeText="Asset"
          badgeVariant="neutral"
          icon={DollarSign}
        />
        <StatCard
          title="Reorder Alerts"
          value={lowStockCount.toString()}
          subtitle="Items below safety threshold"
          badgeText={lowStockCount > 0 ? "Action Required" : "Healthy"}
          badgeVariant={lowStockCount > 0 ? "danger" : "success"}
          icon={AlertTriangle}
        />
        <StatCard
          title="Active Warehouses"
          value="3 Yards"
          subtitle="Central Yard, Site Yard A, Logistics"
          badgeText="Online"
          badgeVariant="neutral"
          icon={Warehouse}
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
        <span className="text-slate-400 font-semibold px-2 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Category:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              selectedCategory === cat
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            {cat} {cat !== "ALL" && `(${materials.filter((m) => m.category === cat).length})`}
          </button>
        ))}
      </div>

      {/* Material Master DataTable */}
      <DataTable
        columns={columns}
        data={filteredMaterials}
        searchKey="name"
        searchPlaceholder="Search materials by SKU code, name, or warehouse..."
        filename="Material_Catalog_Master"
      />

      {/* Add New Material SKU Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Register New Material SKU in Catalog"
      >
        <form onSubmit={handleAddMaterial} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Material SKU Code
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Leave blank for auto-code"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value="Structural Materials">Structural Materials</option>
                <option value="Finishing Materials">Finishing Materials</option>
                <option value="MEP">MEP</option>
                <option value="Chemicals & Sealants">Chemicals & Sealants</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Material Name & Specification
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Portland Slag Cement (PSC 50kg Bags)"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Unit of Measure
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value="Bags">Bags</option>
                <option value="Tons">Tons</option>
                <option value="Meters">Meters</option>
                <option value="Sq Mtr">Sq Mtr</option>
                <option value="Liters">Liters</option>
                <option value="Units">Units</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Standard Unit Cost (₹)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={unitCost}
                onChange={(e) => setUnitCost(e.target.value)}
                placeholder="8.50"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Reorder Level
              </label>
              <input
                type="number"
                required
                value={reorderLevel}
                onChange={(e) => setReorderLevel(e.target.value)}
                placeholder="100"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Initial Stock In Hand
              </label>
              <input
                type="number"
                value={stockInHand}
                onChange={(e) => setStockInHand(e.target.value)}
                placeholder="500"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Primary Storage Yard
              </label>
              <select
                value={warehouse}
                onChange={(e) => setWarehouse(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value="Site Warehouse A">Site Warehouse A</option>
                <option value="Central Steel Yard">Central Steel Yard</option>
                <option value="Site Batching Yard">Site Batching Yard</option>
                <option value="Central Logistics Hub">Central Logistics Hub</option>
              </select>
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm"
            >
              Register Material SKU
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
