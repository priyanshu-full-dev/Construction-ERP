# ConstructOS — Enterprise Construction Project Management ERP

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-6.19-2D3748?logo=prisma)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Tests-6%2F6%20Passed-brightgreen)](tests/run-tests.mjs)

**ConstructOS** is a production-grade, full-lifecycle Enterprise Construction Project Management ERP built with Next.js App Router, TypeScript, Prisma ORM, PostgreSQL, and Decimal.js. It models multi-million dollar infrastructure projects from opportunity identification and tender bidding to project handover, punch-list closeout, and warranty management.

---

## 🏗️ Visual Design & Enterprise Layout

Designed to match the high-density, high-usability standards of Procore, Autodesk Construction Cloud, and modern enterprise platforms:
- **Executive Control Center**: S-Curve (Earned Value Management PV vs ACWP), active budget burn, SPI/CPI, and live site manpower.
- **Quantity Take Off & Inventory**: Multi-category material cards (Structural, Finishing, MEP, Chemicals) with real-time stock balances, reservation meters, and shortage reorder alerts.
- **Deep Navy & Slate Palette**: `#0B132B` deep navy sidebar, subtle slate borders (`#E2E8F0`), and safety amber accents (`#F59E0B`).

---

## 🧩 Complete 13 Business Modules

| # | Enterprise Module | Core Functionality |
|---|---|---|
| **1** | **Tenders & Bidding** | Tender registration, statutory eligibility verification, submission deadline tracking, bid submission history, and awarded statuses. |
| **2** | **Estimation & Proposals** | BOQ line item costing with accurate Decimal.js calculations: Direct Cost (Material + Labour + Equipment + Subcon), Overhead %, Contingency %, Profit Margin %, and Applicable Taxes. |
| **3** | **Contracts Management** | Contract registers, retention tracking (5-7.5%), advance payment recoveries, and authorized variation / change order approvals. |
| **4** | **Project Portfolio & WBS** | Multi-project health dashboard, hierarchical Work Breakdown Structure (Foundation, Superstructure, MEP, Finishing), and weighted milestone progress algorithms. |
| **5** | **Engineering & Drawings** | Architectural, structural, and MEP drawing registers with strict revision histories (R0, R1, R2), engineer sign-offs, and transmittal downloads. |
| **6** | **Procurement & Sourcing** | Material Requirement Planning (MRP), RFQ multi-vendor price comparison matrix, and 6-stage Purchase Order approval workflow (Draft → Dept Approved → Finance Sign-Off → Final Approval → Issued → GRN). |
| **7** | **Stores & Inventory** | Multi-warehouse stock ledger, automated available vs reserved stock calculation (`Available = Stock - Reserved`), negative stock prevention, and Goods Receipt Notes (GRN) with QC inspections. |
| **8** | **Construction Site Ops (DPR)** | Daily Progress Reports capturing weather, thermal conditions, 184+ workers attendance by subcontractor, heavy equipment telematics, delay notes, and HSE safety records. |
| **9** | **Finance & Double-Entry** | General ledger adhering strictly to double-entry accounting (`Debit === Credit`), Accounts Receivable (Client Billing), Accounts Payable (Vendor Bills), and payment voucher settlement. |
| **10** | **HR & Workforce Roster** | Employee master directory, project crew allocation, labor attendance records, and overtime tracking. |
| **11** | **Risk Management** | ISO 31000 compliant risk register with Probability (1-5) × Impact (1-5) matrix scoring, severity categorizations (Critical, High, Medium, Low), and designated action owners. |
| **12** | **Handover & Punch List** | Architectural and MEP defect tracking (Open → In Progress → Ready for QC → Closed), commissioning certifications, and client handover sign-off. |
| **13** | **Executive Reports & Export** | Master multi-sheet Excel exports, Cost S-Curve EVM statements, material variance reports, and safety audit packets. |

---

## 🛡️ Role-Based Access Control (14 Enterprise Roles)

ConstructOS includes a built-in server and client permission matrix across 14 roles:
1. `Super Admin`
2. `Company Admin`
3. `Director`
4. `Project Director`
5. `Project Manager`
6. `Site Engineer`
7. `Procurement Manager`
8. `Store Manager`
9. `Finance Manager`
10. `HR Manager`
11. `Design Engineer`
12. `Quality Manager`
13. `Safety Officer`
14. `Client / External Viewer`

*Permissions are enforced both client-side in the UI and server-side across all data mutation endpoints.*

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js `v20+` or `v26+`
- PostgreSQL `v14+` (or Prisma Local Dev DB)

### 2. Environment Variables
Create `.env` from `.env.example`:
```bash
cp .env.example .env
```

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/constructos_erp?schema=public"
NEXTAUTH_SECRET="constructos_super_secret_enterprise_jwt_key_92817491"
NEXTAUTH_URL="http://localhost:3000"
APP_NAME="ConstructOS ERP"
APP_ENV="development"
```

### 3. Generate Prisma Client
```bash
npx prisma generate
```

### 4. Run Automated Test Suite
```bash
npm test
```
*Validates Decimal.js mathematical precision, negative stock defense, balanced double-entry GL ledger, and tiered PO approvals.*

### 5. Build for Production
```bash
npm run build
```

### 6. Start the Server
```bash
npm run start # or npm run dev for local live reloading
```
Open [http://localhost:3000](http://localhost:3000) to view the ERP dashboard.
