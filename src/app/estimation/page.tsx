"use client";

import React, { useState } from "react";
import { erpStore } from "@/lib/db/store";
import { formatCurrency } from "@/lib/utils";
import { DataTable, Column } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Plus, Calculator, FileSpreadsheet, ArrowRight, Check } from "lucide-react";
import { BOQItemSeed } from "@/lib/db/mock-data";

export default function EstimationPage() {
  const [boqItems, setBoqItems] = useState(erpStore.getBOQItems());
  const [overheadRate, setOverheadRate] = useState(10);
  const [contingencyRate, setContingencyRate] = useState(5);
  const [marginRate, setMarginRate] = useState(15);
  const [taxRate, setTaxRate] = useState(18);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemCode, setItemCode] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<BOQItemSeed["category"]>("MATERIAL");
  const [unit, setUnit] = useState("m3");
  const [quantity, setQuantity] = useState("");
  const [unitRate, setUnitRate] = useState("");

  const costing = erpStore.calculateProposal(
    overheadRate,
    contingencyRate,
    marginRate,
    taxRate
  );

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemCode || !description || !quantity || !unitRate) return;

    erpStore.addBOQItem({
      itemCode,
      description,
      category,
      unit,
      quantity: parseFloat(quantity),
      unitRate: parseFloat(unitRate),
    });

    setBoqItems([...erpStore.getBOQItems()]);
    setIsModalOpen(false);
    setItemCode("");
    setDescription("");
    setQuantity("");
    setUnitRate("");
  };

  const columns: Column<BOQItemSeed>[] = [
    {
      header: "Item Code",
      accessorKey: "itemCode",
      cell: (row) => <span className="font-bold text-blue-600 dark:text-blue-400">{row.itemCode}</span>,
    },
    {
      header: "Description / Work Scope",
      accessorKey: "description",
      cell: (row) => <span className="font-semibold text-slate-900 dark:text-white">{row.description}</span>,
    },
    {
      header: "Cost Category",
      accessorKey: "category",
      cell: (row) => {
        const colors: Record<string, string> = {
          MATERIAL: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 border-blue-200 dark:border-blue-800",
          LABOUR: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border-amber-200 dark:border-amber-800",
          EQUIPMENT: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800",
          SUBCON: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-400 border-purple-200 dark:border-purple-800",
        };
        return (
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${colors[row.category]}`}>
            {row.category}
          </span>
        );
      },
    },
    {
      header: "Quantity",
      accessorKey: "quantity",
      cell: (row) => <span>{row.quantity.toLocaleString()} {row.unit}</span>,
    },
    {
      header: "Unit Rate",
      accessorKey: "unitRate",
      cell: (row) => <span>{formatCurrency(row.unitRate)}</span>,
    },
    {
      header: "Total Line Amount",
      accessorKey: "totalAmount",
      cell: (row) => <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(row.totalAmount)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            BOQ Estimation & Bid Pricing Engine
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Build detailed Bills of Quantities, apply overheads, margins, contingencies, and generate statutory proposals.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add BOQ Line Item</span>
        </button>
      </div>

      {/* Financial Proposal Computation Summary (Calculated with Decimal.js) */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg border border-slate-800">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-sm tracking-tight">
              Enterprise Costing & Bid Proposal Model
            </h3>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-800">
            Formulas: Verified Direct Cost + Markups
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 text-xs">
          <div>
            <span className="text-slate-400 block text-[11px]">Material Direct Cost</span>
            <span className="font-bold text-white text-sm">{formatCurrency(costing.materialCost)}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Labour Direct Cost</span>
            <span className="font-bold text-white text-sm">{formatCurrency(costing.labourCost)}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Equipment Direct Cost</span>
            <span className="font-bold text-white text-sm">{formatCurrency(costing.equipmentCost)}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Subcontractor Cost</span>
            <span className="font-bold text-white text-sm">{formatCurrency(costing.subconCost)}</span>
          </div>
          <div className="sm:col-span-2 bg-slate-800/80 p-2 rounded-lg border border-slate-700">
            <span className="text-amber-400 block font-semibold text-[11px]">Total Direct Project Cost</span>
            <span className="font-extrabold text-white text-base">{formatCurrency(costing.directCost)}</span>
          </div>
        </div>

        {/* Configurable Sliders / Multipliers */}
        <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div>
            <label className="text-slate-300 block mb-1">Overhead Rate: <strong>{overheadRate}%</strong> ({formatCurrency(costing.overhead)})</label>
            <input
              type="range"
              min="0"
              max="25"
              value={overheadRate}
              onChange={(e) => setOverheadRate(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>
          <div>
            <label className="text-slate-300 block mb-1">Contingency: <strong>{contingencyRate}%</strong> ({formatCurrency(costing.contingency)})</label>
            <input
              type="range"
              min="0"
              max="15"
              value={contingencyRate}
              onChange={(e) => setContingencyRate(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>
          <div>
            <label className="text-slate-300 block mb-1">Profit Margin: <strong>{marginRate}%</strong> ({formatCurrency(costing.margin)})</label>
            <input
              type="range"
              min="5"
              max="35"
              value={marginRate}
              onChange={(e) => setMarginRate(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>
          <div>
            <label className="text-slate-300 block mb-1">Applicable Tax (GST/VAT): <strong>{taxRate}%</strong> ({formatCurrency(costing.tax)})</label>
            <input
              type="range"
              min="0"
              max="28"
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="w-full accent-purple-500"
            />
          </div>
        </div>

        {/* Final Proposal Price Banner */}
        <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-blue-900 to-indigo-900 border border-blue-700/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold block">
              Calculated Statutory Proposal Price
            </span>
            <div className="text-2xl font-black text-white tracking-tight">
              {formatCurrency(costing.finalProposalPrice)}
            </div>
          </div>
          <button
            onClick={() => alert(`Proposal Price of ${formatCurrency(costing.finalProposalPrice)} exported to official proposal documentation!`)}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Generate Bid Proposal PDF</span>
          </button>
        </div>
      </div>

      {/* BOQ Items DataTable */}
      <DataTable
        columns={columns}
        data={boqItems}
        searchKey="description"
        searchPlaceholder="Filter items by description, code or category..."
        filename="Bill_of_Quantities"
      />

      {/* Add BOQ Item Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Bill of Quantities (BOQ) Item">
        <form onSubmit={handleAddItem} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Item Code
              </label>
              <input
                type="text"
                required
                value={itemCode}
                onChange={(e) => setItemCode(e.target.value)}
                placeholder="e.g. CIV-004"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Cost Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              >
                <option value="MATERIAL">MATERIAL</option>
                <option value="LABOUR">LABOUR</option>
                <option value="EQUIPMENT">EQUIPMENT</option>
                <option value="SUBCON">SUBCONTRACTOR</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Description / Scope of Work
            </label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Structural steel primer and intumescent fireproofing coating"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Unit
              </label>
              <input
                type="text"
                required
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="m3, ton, sqm"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Quantity
              </label>
              <input
                type="number"
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="100"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Unit Rate (₹)
              </label>
              <input
                type="number"
                required
                value={unitRate}
                onChange={(e) => setUnitRate(e.target.value)}
                placeholder="250"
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
              Add Item
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
