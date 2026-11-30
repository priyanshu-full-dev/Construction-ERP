export interface ProjectSeed {
  id: string;
  code: string;
  name: string;
  client: string;
  location: string;
  projectManager: string;
  startDate: string;
  endDate: string;
  status: "PLANNING" | "ACTIVE" | "ON_HOLD" | "DELAYED" | "COMPLETED";
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  progress: number;
  baselineCost: number;
  actualCost: number;
  committedCost: number;
  remainingBudget: number;
  workersOnSite: number;
  activeEquipment: number;
  ltiDays: number;
  spi: number; // Schedule Performance Index
  cpi: number; // Cost Performance Index
}

export interface TenderSeed {
  id: string;
  referenceNo: string;
  title: string;
  client: string;
  submissionDeadline: string;
  estimatedValue: number;
  bidAmount: number;
  status: "DRAFT" | "BID_PREPARATION" | "SUBMITTED" | "UNDER_EVALUATION" | "AWARDED" | "REJECTED";
  eligibilityNotes: string;
  location: string;
}

export interface BOQItemSeed {
  id: string;
  itemCode: string;
  description: string;
  unit: string;
  quantity: number;
  unitRate: number;
  totalAmount: number;
  category: "MATERIAL" | "LABOUR" | "EQUIPMENT" | "SUBCON";
}

export interface ContractSeed {
  id: string;
  contractNumber: string;
  title: string;
  client: string;
  contractValue: number;
  retentionRate: number; // %
  retentionAmount: number;
  advancePayment: number;
  startDate: string;
  endDate: string;
  status: "DRAFT" | "ACTIVE" | "REVISED" | "COMPLETED";
}

export interface MaterialSeed {
  id: string;
  code: string;
  name: string;
  category: string;
  unit: string;
  unitCost: number;
  reorderLevel: number;
  stockInHand: number;
  reservedStock: number;
  availableStock: number;
  warehouse: string;
}

export interface PurchaseOrderSeed {
  id: string;
  poNumber: string;
  project: string;
  vendor: string;
  totalAmount: number;
  status: "DRAFT" | "SUBMITTED" | "DEPARTMENT_APPROVED" | "FINANCE_APPROVED" | "APPROVED" | "ISSUED" | "PARTIALLY_RECEIVED" | "COMPLETED";
  deliveryDate: string;
  itemsCount: number;
}

export interface DPRSeed {
  id: string;
  projectId: string;
  projectName: string;
  reportDate: string;
  weather: string;
  temperature: string;
  workersCount: number;
  equipmentCount: number;
  workSummary: string;
  delaysNotes: string;
  safetyNotes: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  submittedBy: string;
  activities: {
    name: string;
    plannedQty: number;
    completedQty: number;
    unit: string;
    location: string;
  }[];
}

export interface InvoiceSeed {
  id: string;
  invoiceNumber: string;
  project: string;
  party: string;
  type: "CLIENT_BILLING" | "VENDOR_BILL";
  issueDate: string;
  dueDate: string;
  totalAmount: number;
  paidAmount: number;
  status: "PENDING" | "PARTIAL" | "PAID" | "OVERDUE";
}

export interface RiskSeed {
  id: string;
  riskCode: string;
  project: string;
  title: string;
  category: "FINANCIAL" | "SCHEDULE" | "SAFETY" | "TECHNICAL" | "ENVIRONMENTAL";
  probability: number; // 1-5
  impact: number; // 1-5
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  mitigation: string;
  owner: string;
  status: "OPEN" | "MITIGATED" | "CLOSED";
}

export interface PunchListSeed {
  id: string;
  itemNumber: string;
  project: string;
  title: string;
  location: string;
  trade: string;
  status: "OPEN" | "IN_PROGRESS" | "READY_FOR_INSPECTION" | "CLOSED";
  assignedTo: string;
  dueDate: string;
}

export const INITIAL_PROJECTS: ProjectSeed[] = [
  {
    id: "proj-01",
    code: "PRJ-2026-001",
    name: "Apex Commercial Tower - Phase 3: Structural",
    client: "Apex Properties Ltd",
    location: "45 Financial District Boulevard, Metro City",
    projectManager: "Sarah Jenkins (Project Director)",
    startDate: "2025-06-15",
    endDate: "2027-04-30",
    status: "ACTIVE",
    priority: "HIGH",
    progress: 64.2,
    baselineCost: 22000000,
    actualCost: 14200000,
    committedCost: 4500000,
    remainingBudget: 3300000,
    workersOnSite: 184,
    activeEquipment: 5,
    ltiDays: 142,
    spi: 0.98,
    cpi: 1.04,
  },
  {
    id: "proj-02",
    code: "PRJ-2026-002",
    name: "Metro Transit Viaduct Package 4",
    client: "Metro Transport Authority",
    location: "Sector 12 to Sector 24 Elevated Corridor",
    projectManager: "David Chen, PE",
    startDate: "2025-01-10",
    endDate: "2026-12-15",
    status: "ACTIVE",
    priority: "CRITICAL",
    progress: 78.5,
    baselineCost: 45000000,
    actualCost: 35200000,
    committedCost: 6100000,
    remainingBudget: 3700000,
    workersOnSite: 230,
    activeEquipment: 8,
    ltiDays: 310,
    spi: 1.02,
    cpi: 0.99,
  },
  {
    id: "proj-03",
    code: "PRJ-2026-003",
    name: "Harbor Logistics Hub & Deep Cold Storage",
    client: "Global Maritime Logistics Inc",
    location: "Pier 14, East Deepwater Port",
    projectManager: "Elena Rostova",
    startDate: "2025-09-01",
    endDate: "2027-08-30",
    status: "ACTIVE",
    priority: "MEDIUM",
    progress: 35.0,
    baselineCost: 18750000,
    actualCost: 6560000,
    committedCost: 5200000,
    remainingBudget: 6990000,
    workersOnSite: 96,
    activeEquipment: 4,
    ltiDays: 88,
    spi: 0.95,
    cpi: 1.01,
  },
  {
    id: "proj-04",
    code: "PRJ-2026-004",
    name: "Civic Hospital Pediatric Wing Expansion",
    client: "Municipal Health Services",
    location: "800 Healthcare Park Ave",
    projectManager: "Marcus Vance",
    startDate: "2024-11-01",
    endDate: "2026-08-15",
    status: "ACTIVE",
    priority: "HIGH",
    progress: 92.0,
    baselineCost: 32000000,
    actualCost: 29400000,
    committedCost: 1800000,
    remainingBudget: 800000,
    workersOnSite: 65,
    activeEquipment: 2,
    ltiDays: 420,
    spi: 1.01,
    cpi: 1.02,
  },
];

export const INITIAL_TENDERS: TenderSeed[] = [
  {
    id: "tnd-01",
    referenceNo: "TND-2026-089",
    title: "Coastal Expressway Bridge Expansion & Flyover",
    client: "State Department of Transportation",
    submissionDeadline: "2026-12-15",
    estimatedValue: 52000000,
    bidAmount: 51250000,
    status: "UNDER_EVALUATION",
    eligibilityNotes: "Pre-qualified Tier-1 Bridge Contractor status verified.",
    location: "Highway 101 South Coastal Corridor",
  },
  {
    id: "tnd-02",
    referenceNo: "TND-2026-094",
    title: "Central Business District Tower B (42 Floors)",
    client: "Apex Properties Ltd",
    submissionDeadline: "2026-10-30",
    estimatedValue: 110000000,
    bidAmount: 108450000,
    status: "AWARDED",
    eligibilityNotes: "Award notification received. Contract drafting in progress.",
    location: "Central Financial Core",
  },
  {
    id: "tnd-03",
    referenceNo: "TND-2026-102",
    title: "High-Speed Rail Terminal Phase 1",
    client: "National Rail Infrastructure Corp",
    submissionDeadline: "2027-01-20",
    estimatedValue: 88430000,
    bidAmount: 87100000,
    status: "BID_PREPARATION",
    eligibilityNotes: "BOQ estimation and subcontractor rate negotiation active.",
    location: "North Metro Junction",
  },
  {
    id: "tnd-04",
    referenceNo: "TND-2026-108",
    title: "Renewable Energy Industrial Park Substations",
    client: "GreenGrid Utilities",
    submissionDeadline: "2026-12-28",
    estimatedValue: 24500000,
    bidAmount: 23900000,
    status: "SUBMITTED",
    eligibilityNotes: "Technical bid opening scheduled for Dec 30.",
    location: "Eastern Valley Energy Zone",
  },
];

export const INITIAL_BOQ: BOQItemSeed[] = [
  {
    id: "boq-01",
    itemCode: "CIV-001",
    description: "Reinforced Cement Concrete M30 in Columns & Shear Walls",
    unit: "m3",
    quantity: 4500,
    unitRate: 145,
    totalAmount: 652500,
    category: "MATERIAL",
  },
  {
    id: "boq-02",
    itemCode: "CIV-002",
    description: "Thermo-Mechanically Treated (TMT) Fe500D Reinforcement Steel",
    unit: "ton",
    quantity: 620,
    unitRate: 850,
    totalAmount: 527000,
    category: "MATERIAL",
  },
  {
    id: "boq-03",
    itemCode: "CIV-003",
    description: "Structural Steel Fabrication & Erection (Gr 350)",
    unit: "ton",
    quantity: 340,
    unitRate: 1250,
    totalAmount: 425000,
    category: "MATERIAL",
  },
  {
    id: "boq-04",
    itemCode: "LAB-001",
    description: "Skilled Formwork Carpenters & Bar Benders",
    unit: "mandays",
    quantity: 2800,
    unitRate: 85,
    totalAmount: 238000,
    category: "LABOUR",
  },
  {
    id: "boq-05",
    itemCode: "EQP-001",
    description: "Tower Crane 50m Jib Operation & Mobilization",
    unit: "months",
    quantity: 12,
    unitRate: 14000,
    totalAmount: 168000,
    category: "EQUIPMENT",
  },
  {
    id: "boq-06",
    itemCode: "SUB-001",
    description: "MEP Electrical Subcontracting - High Voltage Switchgear & Risers",
    unit: "lump sum",
    quantity: 1,
    unitRate: 480000,
    totalAmount: 480000,
    category: "SUBCON",
  },
];

export const INITIAL_CONTRACTS: ContractSeed[] = [
  {
    id: "cnt-01",
    contractNumber: "CNT-2025-044",
    title: "Apex Tower Civil & Structural Core Contract",
    client: "Apex Properties Ltd",
    contractValue: 22000000,
    retentionRate: 5.0,
    retentionAmount: 1100000,
    advancePayment: 2200000,
    startDate: "2025-06-15",
    endDate: "2027-04-30",
    status: "ACTIVE",
  },
  {
    id: "cnt-02",
    contractNumber: "CNT-2025-078",
    title: "Viaduct Package 4 Construction Works",
    client: "Metro Transport Authority",
    contractValue: 45000000,
    retentionRate: 7.5,
    retentionAmount: 3375000,
    advancePayment: 4500000,
    startDate: "2025-01-10",
    endDate: "2026-12-15",
    status: "ACTIVE",
  },
];

export const INITIAL_MATERIALS: MaterialSeed[] = [
  {
    id: "mat-01",
    code: "MAT-CEM-01",
    name: "Portland Pozzolana Cement (50kg Bags)",
    category: "Structural Materials",
    unit: "Bags",
    unitCost: 8.5,
    reorderLevel: 500,
    stockInHand: 1420,
    reservedStock: 400,
    availableStock: 1020,
    warehouse: "Site Warehouse A",
  },
  {
    id: "mat-02",
    code: "MAT-STL-02",
    name: "TMT Rebar 16mm High Tensile Steel",
    category: "Structural Materials",
    unit: "Tons",
    unitCost: 820.0,
    reorderLevel: 25,
    stockInHand: 48,
    reservedStock: 15,
    availableStock: 33,
    warehouse: "Central Steel Yard",
  },
  {
    id: "mat-03",
    code: "MAT-AGG-03",
    name: "Coarse Aggregates (20mm Crushed Blue Granite)",
    category: "Structural Materials",
    unit: "Tons",
    unitCost: 28.0,
    reorderLevel: 100,
    stockInHand: 350,
    reservedStock: 80,
    availableStock: 270,
    warehouse: "Site Batching Yard",
  },
  {
    id: "mat-04",
    code: "MAT-MEP-01",
    name: "PVC Conduit Pipes 25mm Heavy Duty",
    category: "MEP",
    unit: "Meters",
    unitCost: 2.4,
    reorderLevel: 1000,
    stockInHand: 3200,
    reservedStock: 1200,
    availableStock: 2000,
    warehouse: "Site Warehouse A",
  },
  {
    id: "mat-05",
    code: "MAT-FIN-01",
    name: "Vitrified Anti-Skid Floor Tiles 600x600mm",
    category: "Finishing Materials",
    unit: "Sq Mtr",
    unitCost: 19.5,
    reorderLevel: 300,
    stockInHand: 1200,
    reservedStock: 450,
    availableStock: 750,
    warehouse: "Central Logistics Hub",
  },
  {
    id: "mat-06",
    code: "MAT-CHE-01",
    name: "High Performance Concrete Waterproofing Admixture",
    category: "Chemicals & Sealants",
    unit: "Liters",
    unitCost: 6.8,
    reorderLevel: 200,
    stockInHand: 650,
    reservedStock: 100,
    availableStock: 550,
    warehouse: "Site Warehouse A",
  },
];

export const INITIAL_POS: PurchaseOrderSeed[] = [
  {
    id: "po-01",
    poNumber: "PO-2026-041",
    project: "Apex Commercial Tower - Phase 3: Structural",
    vendor: "UltraCem Industrial Supplies",
    totalAmount: 185000,
    status: "APPROVED",
    deliveryDate: "2026-12-05",
    itemsCount: 3,
  },
  {
    id: "po-02",
    poNumber: "PO-2026-042",
    project: "Apex Commercial Tower - Phase 3: Structural",
    vendor: "Apex Steel Rolling Mills",
    totalAmount: 410000,
    status: "PARTIALLY_RECEIVED",
    deliveryDate: "2026-11-30",
    itemsCount: 4,
  },
  {
    id: "po-03",
    poNumber: "PO-2026-043",
    project: "Metro Transit Viaduct Package 4",
    vendor: "National Precast Components Ltd",
    totalAmount: 890000,
    status: "FINANCE_APPROVED",
    deliveryDate: "2026-12-20",
    itemsCount: 2,
  },
  {
    id: "po-04",
    poNumber: "PO-2026-044",
    project: "Civic Hospital Pediatric Wing Expansion",
    vendor: "ThermaFlow MEP Systems",
    totalAmount: 320000,
    status: "DEPARTMENT_APPROVED",
    deliveryDate: "2027-01-10",
    itemsCount: 6,
  },
];

export const INITIAL_DPR: DPRSeed[] = [
  {
    id: "dpr-01",
    projectId: "proj-01",
    projectName: "Apex Commercial Tower - Phase 3: Structural",
    reportDate: "2026-11-26",
    weather: "Clear & Sunny",
    temperature: "28°C",
    workersCount: 184,
    equipmentCount: 5,
    workSummary: "Completed concrete pour for Level 14 floor slab grid C-F. Rebar tying for shear wall core Level 15 in progress. MEP electrical sleeve placement verified before pour.",
    delaysNotes: "Concrete transit mixer delayed 25 mins due to city morning traffic; pour rate adjusted to compensate.",
    safetyNotes: "100% PPE compliance observed during morning toolbox talk. Fall arrest harnesses inspected on Level 14 edge decking.",
    status: "APPROVED",
    submittedBy: "Rajesh Sharma (Lead Site Engineer)",
    activities: [
      { name: "Slab Concrete Pour M35", plannedQty: 180, completedQty: 180, unit: "m3", location: "Level 14 Slab" },
      { name: "Shear Wall Rebar Tying", plannedQty: 14, completedQty: 11.5, unit: "tons", location: "Core Lift 3 & 4" },
      { name: "Decking Formwork Stripping", plannedQty: 420, completedQty: 420, unit: "sqm", location: "Level 12 Underside" },
    ],
  },
];

export const INITIAL_INVOICES: InvoiceSeed[] = [
  {
    id: "inv-01",
    invoiceNumber: "INV-AR-2026-018",
    project: "Apex Commercial Tower - Phase 3: Structural",
    party: "Apex Properties Ltd",
    type: "CLIENT_BILLING",
    issueDate: "2026-11-10",
    dueDate: "2026-12-10",
    totalAmount: 1850000,
    paidAmount: 1850000,
    status: "PAID",
  },
  {
    id: "inv-02",
    invoiceNumber: "INV-AR-2026-019",
    project: "Metro Transit Viaduct Package 4",
    party: "Metro Transport Authority",
    type: "CLIENT_BILLING",
    issueDate: "2026-11-15",
    dueDate: "2026-12-15",
    totalAmount: 3200000,
    paidAmount: 1500000,
    status: "PARTIAL",
  },
  {
    id: "inv-03",
    invoiceNumber: "BILL-AP-2026-092",
    project: "Apex Commercial Tower - Phase 3: Structural",
    party: "Apex Steel Rolling Mills",
    type: "VENDOR_BILL",
    issueDate: "2026-11-05",
    dueDate: "2026-12-05",
    totalAmount: 410000,
    paidAmount: 0,
    status: "PENDING",
  },
];

export const INITIAL_RISKS: RiskSeed[] = [
  {
    id: "risk-01",
    riskCode: "RSK-001",
    project: "Apex Commercial Tower",
    title: "Structural Steel Price Volatility (Tariff Increase)",
    category: "FINANCIAL",
    probability: 4,
    impact: 4,
    severity: "HIGH",
    mitigation: "Execute forward contract locking supplier prices for remaining 800 tons of structural steel.",
    owner: "Procurement Director",
    status: "OPEN",
  },
  {
    id: "risk-02",
    riskCode: "RSK-002",
    project: "Metro Transit Viaduct Package 4",
    title: "Monsoon Groundwater Ingress at Pier Foundation 18",
    category: "TECHNICAL",
    probability: 3,
    impact: 5,
    severity: "CRITICAL",
    mitigation: "Deploy high-capacity dewatering submersible pumps and install sheet piling cutoff wall.",
    owner: "Geotechnical Lead",
    status: "OPEN",
  },
  {
    id: "risk-03",
    riskCode: "RSK-003",
    project: "Civic Hospital Pediatric Wing Expansion",
    title: "Specialized Medical Gas Piping Inspection Clearance Delay",
    category: "SCHEDULE",
    probability: 3,
    impact: 3,
    severity: "MEDIUM",
    mitigation: "Pre-inspect joints with third-party NDT agency before statutory health inspector site walk.",
    owner: "QA/QC Manager",
    status: "MITIGATED",
  },
];

export const INITIAL_PUNCHLIST: PunchListSeed[] = [
  {
    id: "punch-01",
    itemNumber: "PNC-041",
    project: "Civic Hospital Pediatric Wing Expansion",
    title: "Acoustic ceiling tile alignment in Corridor 3B",
    location: "Level 3, East Corridor",
    trade: "CARPENTRY",
    status: "OPEN",
    assignedTo: "Interior Craft Subcontractor",
    dueDate: "2026-12-01",
  },
  {
    id: "punch-02",
    itemNumber: "PNC-042",
    project: "Civic Hospital Pediatric Wing Expansion",
    title: "Fire suppression sprinkler head trim ring missing",
    location: "Ward Room 314",
    trade: "PLUMBING",
    status: "IN_PROGRESS",
    assignedTo: "SafeFlow Systems",
    dueDate: "2026-11-29",
  },
  {
    id: "punch-03",
    itemNumber: "PNC-043",
    project: "Apex Commercial Tower",
    title: "Epoxy floor finish minor scuff near freight elevator entrance",
    location: "Basement 2 Parking",
    trade: "PAINTING",
    status: "READY_FOR_INSPECTION",
    assignedTo: "ProCoat Services",
    dueDate: "2026-11-28",
  },
];
