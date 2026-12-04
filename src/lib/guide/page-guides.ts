export interface SectionNote {
  name: string;
  en: string;
  hi: string;
}

export interface PageGuide {
  path: string;
  group: string;
  title: string;
  summary: {
    en: string;
    hi: string;
  };
  clientPitch: {
    en: string;
    hi: string;
  };
  sections: SectionNote[];
}

export const PAGE_GUIDES: PageGuide[] = [
  {
    path: "/dashboard",
    group: "OVERVIEW",
    title: "Executive Dashboard",
    summary: {
      en: "Central command center giving directors a real-time view of budget burn, schedule health (SPI), site safety, and pending approvals.",
      hi: "Ye company ka main Control Center hai jahan Director ya Owner ko ek screen par budget, schedule speed (SPI), safety record aur pending kaam dikhta hai.",
    },
    clientPitch: {
      en: "Replaces fragmented Excel reports with live Earned Value (PV vs. ACWP) tracking and instant site-to-boardroom visibility.",
      hi: "Client ko alag-alag Excel files dekhne ki zaroorat nahi — live cost vs schedule aur site ki report yahin milti hai.",
    },
    sections: [
      {
        name: "1. Control Header & Quick Actions",
        en: "Shows Live Feed status and 1-click shortcuts to Site Daily Operations (DPR) and Executive Reports.",
        hi: "Upar Live Feed status aur direct shortcut buttons hain Site Operations aur Executive Reports par jaane ke liye.",
      },
      {
        name: "2. Top 4 Primary KPI Cards",
        en: "Tracks Active Budget Spent (₹1.42 Cr / CPI), Schedule Performance (SPI), HSE Safety (LTI-free days), and Pending RFIs/Submittals.",
        hi: "Char main KPI cards: kitna budget kharch hua (CPI), kaam time par hai ya peeche (SPI), kitne din bina accident (HSE), aur kitne RFIs pending hain.",
      },
      {
        name: "3. Cost vs. Schedule S-Curve",
        en: "Interactive Recharts area graph comparing Planned Value (PV) against Actual Cost (ACWP) month-by-month to spot cost savings or overruns early.",
        hi: "Ye S-Curve graph dikhata hai ki har mahine kitna kharch plan tha (Blue) vs asli kharch kitna hua (Amber), taaki cost overrun pehle pakda ja sake.",
      },
      {
        name: "4. Daily Site Operations Card",
        en: "Live snapshot of workers on site, active heavy machinery units, and morning safety toolbox briefing attendance.",
        hi: "Aaj site par kitne workers hain, kitni machines chal rahi hain aur morning safety briefing attendance 100% hui ya nahi.",
      },
      {
        name: "5. Procurement & Bid Levelling Register",
        en: "Bottom summary table of active Purchase Orders, selected vendors, delivery dates, and approval status.",
        hi: "Neeche table mein chal rahe Purchase Orders, vendor ka naam, total amount aur delivery status dikhta hai.",
      },
    ],
  },
  {
    path: "/projects",
    group: "OVERVIEW",
    title: "Project Portfolio & WBS",
    summary: {
      en: "Manages all active construction sites along with a multi-level hierarchical Work Breakdown Structure (WBS) from foundation to handover.",
      hi: "Yahan company ke saare ongoing construction projects aur unka step-by-step WBS (Foundation se Finishing tak) manage hota hai.",
    },
    clientPitch: {
      en: "Links every site activity, responsible subcontractor, and weighted progress percentage directly to overall project completion.",
      hi: "Har phase (Substructure, Superstructure, Facade, MEP) ka alag weightage aur live progress percentage track hota hai.",
    },
    sections: [
      {
        name: "1. Active Project Portfolio Cards",
        en: "Displays each project's code, site location, budget utilization bar, SPI, LTI days, and completion percentage.",
        hi: "Upar project cards mein har site ka code, location, budget kitna use hua aur total completion % dikhta hai.",
      },
      {
        name: "2. Hierarchical WBS Tree (1.0 – 5.0)",
        en: "Expandable 5-phase breakdown (Substructure, Superstructure, Facade, MEP, Finishing) with weighted progress and dates.",
        hi: "Neeche expandable WBS tree hai — kisi bhi phase par click karke uske andar ke sub-tasks, dates aur responsible contractor ko dekh sakte hain.",
      },
      {
        name: "3. Activity & Subcontractor Tracking",
        en: "Inside each expanded phase, shows individual work packages (e.g., Raft Foundation, Tower Slabs) and assigned execution teams.",
        hi: "Har sub-task mein kaunsi team ya subcontractor kaam kar rahi hai aur kitna percent complete hua hai, wo clear dikhta hai.",
      },
    ],
  },
  {
    path: "/tenders",
    group: "COMMERCIAL & TENDERS",
    title: "Tenders & Bidding",
    summary: {
      en: "Tracks pre-construction business development: tender registrations, bid deadlines, submitted values, and win/loss status.",
      hi: "Project milne se pehle ka saara kaam yahan hota hai — naye tenders register karna, bid value dalna aur deadline track karna.",
    },
    clientPitch: {
      en: "Prevents missed bid deadlines and keeps full audit history of estimated vs. quoted values from preparation to award.",
      hi: "Isse koi bhi tender deadline miss nahi hoti aur bid preparation se lekar AWARDED/REJECTED tak poora record safe rehta hai.",
    },
    sections: [
      {
        name: "1. Register New Tender Action",
        en: "Opens a modal form to log a new tender opportunity with client authority, estimated value, bid amount, and deadline.",
        hi: "Top-right 'Register New Tender' button se naya tender opportunity, client ka naam, estimate aur deadline turant add kar sakte hain.",
      },
      {
        name: "2. Tender & Bid Register Table",
        en: "Searchable, sortable table with auto-generated reference numbers, bid comparison, status badges, and Excel export.",
        hi: "Table mein har tender ka reference no, estimated value vs hamari bid value aur current status dikhta hai, saath hi Excel export bhi hai.",
      },
      {
        name: "3. Live Bid Workflow Actions",
        en: "One-click stage progression buttons inside each row (Submit Bid → Mark Awarded / Rejected).",
        hi: "Row ke andar buttons se tender ko seedha BID_PREPARATION se SUBMITTED aur AWARDED state mein move kar sakte hain.",
      },
    ],
  },
  {
    path: "/estimation",
    group: "COMMERCIAL & TENDERS",
    title: "Estimation & BOQ",
    summary: {
      en: "Bill of Quantities (BOQ) costing calculator using Decimal.js precision for materials, labour, equipment, markups, and taxes.",
      hi: "Yahan project ka Bill of Quantities (BOQ) banta hai — material, labour, machine aur subcontractor cost jodkar final client quote nikalta hai.",
    },
    clientPitch: {
      en: "Eliminates manual spreadsheet rounding errors with live sliders for overheads, contingency, profit margin, and GST/VAT.",
      hi: "Sliders move karke client ko live dikha sakte hain ki overhead, margin ya tax badalne se final proposal price kaise turant calculate hoti hai.",
    },
    sections: [
      {
        name: "1. Cost Breakdown Summary",
        en: "Auto-aggregates BOQ line items into Material, Labour, Equipment, and Subcontractor direct costs.",
        hi: "BOQ items ko automatically Material, Labour, Equipment aur Subcontractor direct cost mein baantkar total dikhata hai.",
      },
      {
        name: "2. Interactive Markup & Tax Sliders",
        en: "Adjust Overhead %, Contingency %, Profit Margin %, and GST/VAT % to calculate the exact Statutory Proposal Price in real time.",
        hi: "Overhead, Contingency, Profit Margin aur GST ke sliders se real-time bid price recalculate hoti hai (Decimal.js exact precision ke saath).",
      },
      {
        name: "3. BOQ Line Item Table & Add Modal",
        en: "Searchable BOQ schedule showing item codes, quantities, units, unit rates, and a modal to add new line items.",
        hi: "Neeche poora BOQ table hai jisme 'Add BOQ Line Item' button se naye items (m3, Tons, etc.) add kiye ja sakte hain.",
      },
    ],
  },
  {
    path: "/contracts",
    group: "COMMERCIAL & TENDERS",
    title: "Contracts & Orders",
    summary: {
      en: "Governs signed client/subcontractor agreements, retention money holdbacks, advance payments, and Variation / Change Orders.",
      hi: "Project sign hone ke baad contract value, client retention money (5–7.5%), advance recovery aur extra kaam (Change Orders) yahan track hote hain.",
    },
    clientPitch: {
      en: "Protects contractor cashflow by accurately tracking retention escrow and extra-work approvals before execution.",
      hi: "Construction mein extra kaam (Variation Orders) aksar dispute ban jaata hai — yahan cost aur extra days dono approved record mein rehte hain.",
    },
    sections: [
      {
        name: "1. Governing Contracts Register",
        en: "Lists active contracts with total value, calculated retention amount (5–7.5%), advance payment, and start/end dates.",
        hi: "Table mein saare main contracts, unki total value, retention amount, advance payment aur contract duration dikhti hai.",
      },
      {
        name: "2. Variation & Change Orders Section",
        en: "Tracks scope changes (e.g., unforeseen dewatering or pile changes) with financial impact, schedule days added, and approval status.",
        hi: "Neeche Change Orders cards mein extra kaam ki wajah, additional cost (₹) aur kitne extra din schedule mein judenge, wo dikhta hai.",
      },
    ],
  },
  {
    path: "/construction",
    group: "PROJECT EXECUTION",
    title: "Site Operations (DPR)",
    summary: {
      en: "Daily Progress Report (DPR) hub logging daily site attendance, weather, active machinery, planned vs. completed quantities, and HSE compliance.",
      hi: "Site Engineer har roz shaam ko yahan Daily Progress Report (DPR) bharta hai — aaj kitne worker aaye, kitna kaam hua aur safety kaisi rahi.",
    },
    clientPitch: {
      en: "Creates an indisputable daily digital site diary connecting field execution quantities directly to project billing and safety audits.",
      hi: "Paper register ki jagah digital DPR milta hai jisme planned vs completed quantity (e.g., 180 m3 concrete) aur safety notes permanent save hote hain.",
    },
    sections: [
      {
        name: "1. Live Site Snapshot Cards",
        en: "Shows today's on-site workforce (184 workers), active equipment units, weather conditions, and HSE toolbox briefing compliance.",
        hi: "Upar ke 4 cards aaj ki site strength, active machines, weather aur safety compliance ka turant snapshot dikhate hain.",
      },
      {
        name: "2. Submit Daily Progress Report (DPR) Modal",
        en: "Form for site engineers to submit date, weather, manpower, machine count, work summary, and planned vs. actual activity quantities.",
        hi: "Blue button 'Submit Daily Progress Report' se naya DPR turant submit karke list mein live add kiya ja sakta hai.",
      },
      {
        name: "3. Daily Progress Log Timeline",
        en: "Chronological feed of submitted DPRs showing engineer name, executed quantities, delay notes, and safety verification.",
        hi: "Neeche har din ke DPR cards dikhte hain jahan work summary, executed quantities, delays aur safety remarks verify kar sakte hain.",
      },
    ],
  },
  {
    path: "/engineering",
    group: "PROJECT EXECUTION",
    title: "Engineering & Drawings",
    summary: {
      en: "Document Control System managing Structural, Architectural, MEP, and Civil drawings with strict revision history (R0, R1, R2) and sign-offs.",
      hi: "Site par galat ya purani drawing par kaam na ho, isliye yahan saari Structural, Architectural aur MEP drawings ka revision control (R0, R1, R2) hota hai.",
    },
    clientPitch: {
      en: "Ensures site teams only build from 'APPROVED' latest revisions while preserving a complete audit trail of uploads and approvals.",
      hi: "Engineer drawing upload karta hai aur jab tak wo APPROVED mark na ho, team ko pata rehta hai ki abhi review pending hai.",
    },
    sections: [
      {
        name: "1. Upload Revision Drawing Modal",
        en: "Allows uploading a new drawing number, selecting discipline (Structural/Arch/MEP/Civil), and tagging revision level.",
        hi: "'Upload Revision Drawing' button se nayi drawing aur uska revision tag (R0, R1, etc.) register mein add hota hai.",
      },
      {
        name: "2. Controlled Drawing Register",
        en: "Filterable table displaying drawing number, discipline badge, current revision, uploader, approval date, and 1-click Approve action.",
        hi: "Table mein har drawing ki revision, discipline aur status dikhta hai; FOR_APPROVAL drawings ko wahin se 1 click mein Approve kar sakte hain.",
      },
    ],
  },
  {
    path: "/equipment",
    group: "PROJECT EXECUTION",
    title: "Equipment Roster",
    summary: {
      en: "Tracks heavy construction machinery (Tower Cranes, Excavators, Concrete Pumps, Generators), assigned sites, run hours, and preventive maintenance.",
      hi: "Company ki bhaari machines (Cranes, Excavators, Pumps, Generators) kis project par hain, kitne ghante chali aur agli service kab hai, wo yahan track hota hai.",
    },
    clientPitch: {
      en: "Reduces costly site downtime by tracking engine operating hours and upcoming service schedules per asset.",
      hi: "Machine breakdown hone se pehle hi next service date dikh jaati hai, jisse site ka kaam rukne se bachta hai.",
    },
    sections: [
      {
        name: "1. Fleet & Utilization KPI Cards",
        en: "Summary of total heavy fleet units, operational availability, units under maintenance, and logged engine hours.",
        hi: "Upar summary cards mein total fleet count, kitni machines operational hain aur kitni maintenance mein hain, dikhta hai.",
      },
      {
        name: "2. Equipment Telematics & Service Table",
        en: "Searchable asset register showing Asset Tag, model, assigned project, cumulative run hours, next scheduled service, and status.",
        hi: "Table mein har machine ka asset tag, project site, engine run hours aur next service date track hoti hai.",
      },
    ],
  },
  {
    path: "/procurement",
    group: "SUPPLY CHAIN & STORES",
    title: "Procurement & RFQ",
    summary: {
      en: "Manages Purchase Orders (POs) through a strict multi-level approval workflow from site requisition to finance and director sign-off.",
      hi: "Site ke liye material kharidne ka poora Purchase Order (PO) approval system yahan hai — Engineer se PM, Finance aur Director sign-off tak.",
    },
    clientPitch: {
      en: "Enforces financial governance: high-value POs cannot be issued to vendors without sequential Department, Finance, and Director approvals.",
      hi: "Bina proper multi-level approval ke koi bhi bada PO vendor ko issue nahi ho sakta — isse unauthorized kharche par poora control rehta hai.",
    },
    sections: [
      {
        name: "1. 6-Stage Approval Pipeline",
        en: "Visual workflow map: Requisition → Dept Approval → Finance Sign-Off → Final Approval (>₹1,00,000) → PO Issuance → GRN Delivery.",
        hi: "Upar dark banner mein 6-stage approval pipeline dikhti hai jo client ko samjhati hai ki PO kin-kin stages se pass hota hai.",
      },
      {
        name: "2. Purchase Orders Register & Action Buttons",
        en: "Interactive PO table where you can advance live PO statuses step-by-step (Finance Sign-Off → Director Approve → Issue PO).",
        hi: "Table mein har PO ke saamne live approval buttons hain jinpar click karke aap client ko real-time stage progression dikha sakte hain.",
      },
    ],
  },
  {
    path: "/inventory",
    group: "SUPPLY CHAIN & STORES",
    title: "Warehouses & Stock",
    summary: {
      en: "Real-time site store management for receiving materials via GRN (Goods Receipt Note) and issuing stock to site teams with negative-stock protection.",
      hi: "Site godown/warehouse ka live stock yahan manage hota hai — maal aane par GRN entry aur site par maal dene par Issuance entry.",
    },
    clientPitch: {
      en: "Separates Physical Stock, Reserved Stock, and Available Stock, and strictly blocks issuing more material than what is actually available.",
      hi: "System negative stock hone se rokta hai — jitna available stock hai usse zyada issue karne par turant error deta hai, jisse material chori ya leakage rukti hai.",
    },
    sections: [
      {
        name: "1. Categorized Stock Cards",
        en: "Groups inventory into Structural, Finishing, MEP, and Chemicals with live stock bars, reorder alerts, and warehouse location.",
        hi: "Material cards category-wise dikhte hain jisme Total Stock, Reserved aur Available balance aur low-stock warning badge hota hai.",
      },
      {
        name: "2. Receive GRN Modal",
        en: "Logs incoming vendor deliveries by recording Received, Accepted, and Rejected quantities directly into store inventory.",
        hi: "'Receive GRN' button se truck aane par kitna maal aaya, kitna pass hua aur kitna reject hua wo seedha stock mein add hota hai.",
      },
      {
        name: "3. Issue to Site Modal",
        en: "Issues material to a foreman/activity while validating Available Stock (throws safety error if requested quantity exceeds balance).",
        hi: "'Issue Stock' button se kisi foreman ya floor ke kaam ke liye material issue hota hai (available se zyada maangne par system block karta hai).",
      },
    ],
  },
  {
    path: "/inventory/materials",
    group: "SUPPLY CHAIN & STORES",
    title: "Material Catalog",
    summary: {
      en: "Master SKU directory of all construction materials with unit costs, reorder thresholds, total inventory valuation, and new item onboarding.",
      hi: "Ye company ka Master Material Catalog (Item Master) hai jahan har material ka SKU code, rate, reorder level aur total stock valuation dikhta hai.",
    },
    clientPitch: {
      en: "Standardizes material codes and unit rates across all warehouses and projects while flagging items that drop below reorder levels.",
      hi: "Har material ka ek standard code aur rate fix rehta hai aur jo item khatam hone wala ho wo automatically Low Stock dikhata hai.",
    },
    sections: [
      {
        name: "1. Valuation & Low-Stock KPIs",
        en: "Displays total active SKUs, aggregate inventory valuation (₹), and count of items currently below reorder level.",
        hi: "Upar cards mein total active items (SKUs), godown mein rakhe maal ki kul keemat (₹) aur low-stock alerts ka count dikhta hai.",
      },
      {
        name: "2. Category Filter Pills & Add Material Modal",
        en: "Filter catalog by Structural, Finishing, MEP, or Chemicals, or register a brand-new SKU into the master store.",
        hi: "Category pills se turant filter kar sakte hain aur 'Add Material SKU' button se naya item catalog mein jod sakte hain.",
      },
      {
        name: "3. Master Catalog Table",
        en: "Complete SKU list showing unit rates, stock in hand, reserved vs. available quantities, reorder threshold, and Excel export.",
        hi: "Table mein har SKU ka rate, stock breakdown aur warehouse location dikhta hai jise Excel mein export bhi kar sakte hain.",
      },
    ],
  },
  {
    path: "/finance",
    group: "FINANCIALS & ACCOUNTING",
    title: "Financial Overview",
    summary: {
      en: "Integrated construction accounting covering Client Billing (AR), Vendor Bills (AP), Payment Recording, and an auto-balanced Double-Entry General Ledger.",
      hi: "Company ka poora hisaab-kitaab yahan hai — Client ke bills (AR), Vendor ke bills (AP), payment entry aur balanced General Ledger (Debit = Credit).",
    },
    clientPitch: {
      en: "Every payment recorded on an invoice automatically posts a balanced Debit = Credit journal entry into the General Ledger.",
      hi: "Jab aap kisi invoice par payment record karte hain, toh system automatically General Ledger mein Debit aur Credit barabar entry post karta hai.",
    },
    sections: [
      {
        name: "1. Invoices & Billing Register (AP / AR)",
        en: "Tracks Client Progress Bills (Receivables) and Vendor Invoices (Payables) with a 'Record Payment' modal for partial or full settlement.",
        hi: "Pehle tab mein Client aur Vendor ke saare bills hain; 'Record Payment' button se payment dalte hi balance update ho jaata hai.",
      },
      {
        name: "2. General Ledger Journal Entries",
        en: "Shows double-entry accounting vouchers with verified Trial Balance (₹0.00 variance) where every Debit equals Credit.",
        hi: "Doosre tab mein Double-Entry General Ledger entries dikhti hain jahan har voucher mein Debit aur Credit hamesha equal rehta hai.",
      },
      {
        name: "3. Budget vs. Actual Summary Tab",
        en: "Project-level comparison of original budget, committed cost, actual spend, cost variance, and remaining budget.",
        hi: "Teesre tab mein har project ka budget vs actual expenditure summary aur health status dikhta hai.",
      },
    ],
  },
  {
    path: "/finance/budget",
    group: "FINANCIALS & ACCOUNTING",
    title: "Budget vs Actuals",
    summary: {
      en: "Detailed cost-control cockpit breaking down Original Budget, Approved Variations, Committed POs, Actual Spend, and Forecast Cost (EAC) by work package.",
      hi: "Ye deep Cost Control page hai jo har kaam (Foundation, Superstructure, Facade, MEP) ka Original Budget, Variation, Committed PO aur Actual Kharch compare karta hai.",
    },
    clientPitch: {
      en: "Prevents silent cost overruns by showing Committed Costs (open POs) alongside Actual Spend before cash even leaves the bank.",
      hi: "Sirf kharch hua paisa nahi, balki jo POs issue ho chuke hain (Committed Cost) wo bhi dikhta hai taaki project budget se bahar na jaaye.",
    },
    sections: [
      {
        name: "1. Portfolio Cost Filter & KPI Strip",
        en: "Filter across all projects or pick one project to inspect Revised Budget, Committed Cost, Actual Cost, and Remaining Budget.",
        hi: "Upar project dropdown se kisi ek site ya poore portfolio ka Revised Budget, Committed Cost aur Remaining Balance dekh sakte hain.",
      },
      {
        name: "2. Category Comparison Bar Chart",
        en: "Visual Recharts bar graph comparing Revised Budget vs. Committed + Actual spend across Substructure, Superstructure, Facade, and MEP.",
        hi: "Bar chart har construction category mein Budget vs Actual/Committed kharch ko side-by-side compare karke dikhata hai.",
      },
      {
        name: "3. Line-Item Cost Control & EAC Table",
        en: "Granular cost register showing variations, Forecast Cost at Completion (EAC), variance %, and Overrun Risk badges.",
        hi: "Neeche table mein har package ka variation, Forecast Cost (EAC) aur green/amber/red health badge clearly dikhta hai.",
      },
    ],
  },
  {
    path: "/handover",
    group: "GOVERNANCE & AUDIT",
    title: "Handover & Punch List",
    summary: {
      en: "Closeout & commissioning tracker managing architectural/MEP defects (snag list) through contractor rectification, QC inspection, and final client sign-off.",
      hi: "Project handover se pehle jitni chhoti-moti kamiyan (snags / punch list items) hoti hain, unhe fix karwake client handover certificate lene ka module.",
    },
    clientPitch: {
      en: "Ensures zero unresolved snags at handover by enforcing a 4-step verification loop (Open → In Progress → Ready for QC → Closed).",
      hi: "Contractor ke kaam ko seedha Close nahi kiya jaata — pehle Ready for QC hota hai, phir engineer verify karke Close karta hai, tab Handover Certificate unlock hota hai.",
    },
    sections: [
      {
        name: "1. Handover Readiness Banner",
        en: "Displays overall handover readiness percentage, target completion date, and remaining open snags before unlocking the Client Certificate.",
        hi: "Upar dark banner mein Handover Readiness % aur certificate status dikhta hai (saare items CLOSED hone par certificate ready hota hai).",
      },
      {
        name: "2. Punch List & Snag Verification Table",
        en: "Lists defect location, trade (MEP/Facade/Civil), assigned contractor, due date, and 1-click workflow buttons to advance verification.",
        hi: "Table mein har defect ki location, contractor aur action button hai jisse aap live status ko Open se Closed tak move kar sakte hain.",
      },
    ],
  },
  {
    path: "/risks",
    group: "GOVERNANCE & AUDIT",
    title: "Risk Register",
    summary: {
      en: "ISO 31000-aligned enterprise risk matrix quantifying project hazards using Probability × Impact scoring, severity tiers, mitigation plans, and owners.",
      hi: "Project mein aane wale potential khatron (barish, steel price hike, delay, safety) ko pehle se pehchan kar unka Probability × Impact score aur backup plan yahan rakha jaata hai.",
    },
    clientPitch: {
      en: "Gives stakeholders proactive visibility into high-severity technical, supply-chain, and financial risks with clear action owners.",
      hi: "Client ko bharosa milta hai ki har bade risk (CRITICAL/HIGH) ka ek zimmedar Action Owner aur pehle se tay mitigation plan maujood hai.",
    },
    sections: [
      {
        name: "1. Severity & Ownership Risk Matrix",
        en: "Table showing Risk Code, hazard description, mitigation strategy, P × I score (out of 25), severity badge, and assigned owner.",
        hi: "Table mein har risk ka code, mitigation plan, P × I score (e.g. 20/25), severity level aur Action Owner ki poori list dikhti hai.",
      },
    ],
  },
  {
    path: "/reports",
    group: "GOVERNANCE & AUDIT",
    title: "Executive Reports",
    summary: {
      en: "One-click audit & statutory export hub generating multi-sheet Excel workbooks across Projects, Tenders, Invoices, EVM, and HSE audits.",
      hi: "Management meetings aur audit ke liye ek click mein saare projects, tenders, invoices aur safety reports Excel (.XLSX) mein download karne ka center.",
    },
    clientPitch: {
      en: "Produces board-ready multi-tab Excel workbooks instantaneously without manual copy-pasting across departments.",
      hi: "Client ya auditor jab bhi data maange, 'Export Master Workbook' dabate hi multi-sheet Excel file turant ready ho jaati hai.",
    },
    sections: [
      {
        name: "1. Master Workbook Export Action",
        en: "Header button exports Projects, Tenders, and Invoices together into a single multi-sheet `.xlsx` audit file.",
        hi: "Top-right blue button ek hi file mein Projects, Tenders aur Invoices ki alag-alag sheets bana kar Excel download karta hai.",
      },
      {
        name: "2. Domain Audit Report Cards",
        en: "Dedicated report packages for Project Cost S-Curve & EVM, Material Consumption Variance, and HSE Statutory Safety Audits.",
        hi: "Neeche 3 report cards hain: EVM Cost Statement, Material Variance Ledger, aur HSE Safety Audit export.",
      },
    ],
  },
  {
    path: "/settings",
    group: "GOVERNANCE & AUDIT",
    title: "Settings & RBAC",
    summary: {
      en: "Enterprise Role-Based Access Control (RBAC) governance defining View, Create, Edit, Delete, Approve, and Export rights across 14 roles and 13 modules.",
      hi: "System ki security aur permissions yahan se control hoti hain — kis role (Site Engineer, PM, Store Mgr, Finance, Director) ko kis page par kya karne ki ijazat hai.",
    },
    clientPitch: {
      en: "Demonstrates enterprise security: a Site Engineer cannot approve invoices or change contracts, while Directors retain full approval governance.",
      hi: "Client ko dikha sakte hain ki Site Engineer sirf site entry kar sakta hai — wo Finance approve ya Contract delete nahi kar sakta. Sidebar ke neeche se role switch karke bhi test kar sakte hain.",
    },
    sections: [
      {
        name: "1. Interactive Role Selector",
        en: "Pick any of the 14 enterprise roles (Project Director, Site Engineer, Finance Manager, Store Manager, etc.) to inspect its permissions.",
        hi: "Dropdown se kisi bhi 14 role ko select karke check kar sakte hain ki us user ko poore ERP mein kya-kya rights mile hain.",
      },
      {
        name: "2. 13-Module Permission Matrix",
        en: "Clear checkmark/cross grid across View, Create, Edit, Delete, Approve, and Export permissions for every ERP module.",
        hi: "Matrix table mein green check aur cross dikhta hai har module ke liye (View, Create, Edit, Delete, Approve, Export).",
      },
    ],
  },
];

export function getPageGuide(pathname: string): PageGuide {
  if (pathname === "/" || pathname === "") {
    return PAGE_GUIDES[0];
  }
  const exact = PAGE_GUIDES.find((g) => g.path === pathname);
  if (exact) return exact;

  // Fallback longest prefix match (so /inventory/materials matches before /inventory)
  const sorted = [...PAGE_GUIDES].sort((a, b) => b.path.length - a.path.length);
  return sorted.find((g) => pathname.startsWith(g.path)) || PAGE_GUIDES[0];
}
