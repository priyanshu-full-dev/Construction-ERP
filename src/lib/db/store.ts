import {
  INITIAL_PROJECTS,
  INITIAL_TENDERS,
  INITIAL_BOQ,
  INITIAL_CONTRACTS,
  INITIAL_MATERIALS,
  INITIAL_POS,
  INITIAL_DPR,
  INITIAL_INVOICES,
  INITIAL_RISKS,
  INITIAL_PUNCHLIST,
  ProjectSeed,
  TenderSeed,
  BOQItemSeed,
  ContractSeed,
  MaterialSeed,
  PurchaseOrderSeed,
  DPRSeed,
  InvoiceSeed,
  RiskSeed,
  PunchListSeed,
} from "./mock-data";
import Decimal from "decimal.js";

export interface JournalEntryRecord {
  id: string;
  entryNumber: string;
  date: string;
  reference: string;
  narration: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  isPosted: boolean;
}

export interface NotificationRecord {
  id: string;
  title: string;
  message: string;
  type: "DEADLINE" | "APPROVAL" | "RISK" | "INVENTORY" | "FINANCE";
  link: string;
  isRead: boolean;
  createdAt: string;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  avatar: string;
}

// Enterprise Singleton Data Store
class ERPStore {
  public projects: ProjectSeed[] = [...INITIAL_PROJECTS];
  public tenders: TenderSeed[] = [...INITIAL_TENDERS];
  public boqItems: BOQItemSeed[] = [...INITIAL_BOQ];
  public contracts: ContractSeed[] = [...INITIAL_CONTRACTS];
  public materials: MaterialSeed[] = [...INITIAL_MATERIALS];
  public purchaseOrders: PurchaseOrderSeed[] = [...INITIAL_POS];
  public dprs: DPRSeed[] = [...INITIAL_DPR];
  public invoices: InvoiceSeed[] = [...INITIAL_INVOICES];
  public risks: RiskSeed[] = [...INITIAL_RISKS];
  public punchList: PunchListSeed[] = [...INITIAL_PUNCHLIST];
  public journalEntries: JournalEntryRecord[] = [
    {
      id: "je-01",
      entryNumber: "JE-2026-001",
      date: "2026-11-10",
      reference: "INV-AR-2026-018",
      narration: "Billed Client Apex Properties Ltd for Milestone 4 Structural Completion",
      debitAccount: "1200 - Accounts Receivable",
      creditAccount: "4010 - Project Revenue",
      amount: 1850000,
      isPosted: true,
    },
    {
      id: "je-02",
      entryNumber: "JE-2026-002",
      date: "2026-11-12",
      reference: "PO-2026-041",
      narration: "Accrued Concrete Supply Liability for Apex Tower",
      debitAccount: "5010 - Direct Material Cost (Cement/Concrete)",
      creditAccount: "2010 - Accounts Payable",
      amount: 185000,
      isPosted: true,
    },
  ];
  public notifications: NotificationRecord[] = [
    {
      id: "notif-01",
      title: "PO Approval Required",
      message: "PO-2026-044 (₹3,20,000) for Civic Hospital requires Department Head Approval.",
      type: "APPROVAL",
      link: "/procurement",
      isRead: false,
      createdAt: "10 mins ago",
    },
    {
      id: "notif-02",
      title: "Tender Deadline Alert",
      message: "TND-2026-089 (Coastal Expressway) bid submission due in 19 days.",
      type: "DEADLINE",
      link: "/tenders",
      isRead: false,
      createdAt: "1 hour ago",
    },
    {
      id: "notif-03",
      title: "Critical Risk Flagged",
      message: "RSK-002: Groundwater Ingress at Pier 18 reached Critical threshold.",
      type: "RISK",
      link: "/reports",
      isRead: false,
      createdAt: "2 hours ago",
    },
  ];
  public currentUser: UserRecord = {
    id: "usr-01",
    name: "Sarah Jenkins",
    email: "s.jenkins@apexconstruct.com",
    role: "Project Director",
    department: "Executive & Project Governance",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
  };

  // 1. Projects
  public getProjects() {
    return this.projects;
  }

  public getProjectById(id: string) {
    return this.projects.find((p) => p.id === id || p.code === id);
  }

  public addProject(project: Omit<ProjectSeed, "id" | "code"> & { code?: string }) {
    const newCode = project.code || `PRJ-2026-00${this.projects.length + 1}`;
    const newProject: ProjectSeed = {
      ...project,
      id: `proj-${Date.now()}`,
      code: newCode,
    };
    this.projects.unshift(newProject);
    return newProject;
  }

  public updateProject(id: string, updates: Partial<ProjectSeed>) {
    const index = this.projects.findIndex((p) => p.id === id);
    if (index !== -1) {
      this.projects[index] = { ...this.projects[index], ...updates };
      return this.projects[index];
    }
    return null;
  }

  // 2. Tenders
  public getTenders() {
    return this.tenders;
  }

  public addTender(tender: Omit<TenderSeed, "id" | "referenceNo"> & { referenceNo?: string }) {
    const ref = tender.referenceNo || `TND-2026-${110 + this.tenders.length}`;
    const newTender: TenderSeed = {
      ...tender,
      id: `tnd-${Date.now()}`,
      referenceNo: ref,
    };
    this.tenders.unshift(newTender);
    return newTender;
  }

  public updateTenderStatus(id: string, status: TenderSeed["status"]) {
    const item = this.tenders.find((t) => t.id === id);
    if (item) {
      item.status = status;
      return item;
    }
    return null;
  }

  // 3. BOQ & Estimation (Using Decimal.js for precise calculations)
  public getBOQItems() {
    return this.boqItems;
  }

  public addBOQItem(item: Omit<BOQItemSeed, "id" | "totalAmount">) {
    const qty = new Decimal(item.quantity);
    const rate = new Decimal(item.unitRate);
    const total = qty.times(rate).toNumber();

    const newItem: BOQItemSeed = {
      ...item,
      id: `boq-${Date.now()}`,
      totalAmount: total,
    };
    this.boqItems.push(newItem);
    return newItem;
  }

  public calculateProposal(
    overheadPercent = 10,
    contingencyPercent = 5,
    marginPercent = 15,
    taxPercent = 18
  ) {
    let directCost = new Decimal(0);
    let materialCost = new Decimal(0);
    let labourCost = new Decimal(0);
    let equipmentCost = new Decimal(0);
    let subconCost = new Decimal(0);

    for (const item of this.boqItems) {
      const lineTotal = new Decimal(item.quantity).times(item.unitRate);
      directCost = directCost.plus(lineTotal);
      if (item.category === "MATERIAL") materialCost = materialCost.plus(lineTotal);
      else if (item.category === "LABOUR") labourCost = labourCost.plus(lineTotal);
      else if (item.category === "EQUIPMENT") equipmentCost = equipmentCost.plus(lineTotal);
      else if (item.category === "SUBCON") subconCost = subconCost.plus(lineTotal);
    }

    const overhead = directCost.times(overheadPercent).dividedBy(100);
    const contingency = directCost.times(contingencyPercent).dividedBy(100);
    const estimatedProjectCost = directCost.plus(overhead).plus(contingency);
    const margin = estimatedProjectCost.times(marginPercent).dividedBy(100);
    const netPrice = estimatedProjectCost.plus(margin);
    const tax = netPrice.times(taxPercent).dividedBy(100);
    const finalProposalPrice = netPrice.plus(tax);

    return {
      directCost: directCost.toNumber(),
      materialCost: materialCost.toNumber(),
      labourCost: labourCost.toNumber(),
      equipmentCost: equipmentCost.toNumber(),
      subconCost: subconCost.toNumber(),
      overhead: overhead.toNumber(),
      contingency: contingency.toNumber(),
      estimatedProjectCost: estimatedProjectCost.toNumber(),
      margin: margin.toNumber(),
      tax: tax.toNumber(),
      finalProposalPrice: finalProposalPrice.toNumber(),
    };
  }

  // 4. Inventory & Materials
  public getMaterials() {
    return this.materials;
  }

  public addMaterial(material: Omit<MaterialSeed, "id">) {
    const newMaterial: MaterialSeed = {
      ...material,
      id: `mat-${Date.now()}`,
    };
    this.materials.unshift(newMaterial);
    return newMaterial;
  }

  public issueMaterial(materialId: string, quantityToIssue: number, purpose: string, issuedTo: string) {
    const mat = this.materials.find((m) => m.id === materialId);
    if (!mat) throw new Error("Material not found");

    const qty = new Decimal(quantityToIssue);
    const available = new Decimal(mat.availableStock);

    if (qty.greaterThan(available)) {
      throw new Error(`Insufficient available stock! Available: ${mat.availableStock} ${mat.unit}`);
    }

    mat.stockInHand = new Decimal(mat.stockInHand).minus(qty).toNumber();
    mat.availableStock = new Decimal(mat.availableStock).minus(qty).toNumber();

    return {
      material: mat,
      quantityIssued: quantityToIssue,
      purpose,
      issuedTo,
      timestamp: new Date().toISOString(),
    };
  }

  public receiveGRN(materialId: string, receivedQty: number, acceptedQty: number, rejectedQty: number) {
    const mat = this.materials.find((m) => m.id === materialId);
    if (!mat) throw new Error("Material not found");

    const accepted = new Decimal(acceptedQty);
    mat.stockInHand = new Decimal(mat.stockInHand).plus(accepted).toNumber();
    mat.availableStock = new Decimal(mat.availableStock).plus(accepted).toNumber();

    return {
      material: mat,
      accepted: acceptedQty,
      rejected: rejectedQty,
    };
  }

  // 5. Purchase Orders
  public getPurchaseOrders() {
    return this.purchaseOrders;
  }

  public updatePOStatus(id: string, status: PurchaseOrderSeed["status"]) {
    const po = this.purchaseOrders.find((p) => p.id === id);
    if (po) {
      po.status = status;
      return po;
    }
    return null;
  }

  // 6. Daily Progress Reports (DPR)
  public getDPRs() {
    return this.dprs;
  }

  public addDPR(dpr: Omit<DPRSeed, "id">) {
    const newDPR: DPRSeed = {
      ...dpr,
      id: `dpr-${Date.now()}`,
    };
    this.dprs.unshift(newDPR);
    return newDPR;
  }

  // 7. Finance & Invoices
  public getInvoices() {
    return this.invoices;
  }

  public recordPayment(invoiceId: string, paymentAmount: number) {
    const inv = this.invoices.find((i) => i.id === invoiceId);
    if (!inv) throw new Error("Invoice not found");

    const newPaid = new Decimal(inv.paidAmount).plus(paymentAmount);
    inv.paidAmount = newPaid.toNumber();

    if (newPaid.greaterThanOrEqualTo(inv.totalAmount)) {
      inv.status = "PAID";
    } else if (newPaid.greaterThan(0)) {
      inv.status = "PARTIAL";
    }

    // Post balancing journal entry
    const isClient = inv.type === "CLIENT_BILLING";
    const je: JournalEntryRecord = {
      id: `je-${Date.now()}`,
      entryNumber: `JE-2026-${String(this.journalEntries.length + 1).padStart(3, "0")}`,
      date: new Date().toISOString().split("T")[0],
      reference: inv.invoiceNumber,
      narration: `Payment receipt recorded for ${inv.invoiceNumber} (${inv.party})`,
      debitAccount: isClient ? "1020 - Corporate Bank Account" : "2010 - Accounts Payable",
      creditAccount: isClient ? "1200 - Accounts Receivable" : "1020 - Corporate Bank Account",
      amount: paymentAmount,
      isPosted: true,
    };
    this.journalEntries.unshift(je);

    return { invoice: inv, journalEntry: je };
  }

  // 8. Risks & Punchlist
  public getRisks() {
    return this.risks;
  }

  public getPunchList() {
    return this.punchList;
  }

  public updatePunchStatus(id: string, status: PunchListSeed["status"]) {
    const item = this.punchList.find((p) => p.id === id);
    if (item) {
      item.status = status;
      return item;
    }
    return null;
  }
}

// Global singleton instance
const globalForStore = globalThis as unknown as { erpStore: ERPStore | undefined };
export const erpStore = globalForStore.erpStore ?? new ERPStore();
if (process.env.NODE_ENV !== "production") globalForStore.erpStore = erpStore;
