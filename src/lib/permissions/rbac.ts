export type ModuleName =
  | "overview"
  | "tenders"
  | "estimation"
  | "contracts"
  | "projects"
  | "engineering"
  | "procurement"
  | "inventory"
  | "construction"
  | "finance"
  | "reports"
  | "handover"
  | "settings";

export type ActionType = "view" | "create" | "edit" | "delete" | "approve" | "reject" | "export" | "manage";

export type RoleName =
  | "Super Admin"
  | "Company Admin"
  | "Director"
  | "Project Director"
  | "Project Manager"
  | "Site Engineer"
  | "Procurement Manager"
  | "Store Manager"
  | "Finance Manager"
  | "HR Manager"
  | "Design Engineer"
  | "Quality Manager"
  | "Safety Officer"
  | "Client / External Viewer";

// Permission mapping matrix
export const ROLE_PERMISSIONS: Record<RoleName, Record<ModuleName, ActionType[]>> = {
  "Super Admin": {
    overview: ["view", "export", "manage"],
    tenders: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    estimation: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    contracts: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    projects: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    engineering: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    procurement: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    inventory: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    construction: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    finance: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    reports: ["view", "export", "manage"],
    handover: ["view", "create", "edit", "delete", "approve", "reject", "export", "manage"],
    settings: ["view", "create", "edit", "delete", "approve", "manage"],
  },
  "Company Admin": {
    overview: ["view", "export"],
    tenders: ["view", "create", "edit", "delete", "approve", "export"],
    estimation: ["view", "create", "edit", "approve", "export"],
    contracts: ["view", "create", "edit", "approve", "export"],
    projects: ["view", "create", "edit", "delete", "approve", "export"],
    engineering: ["view", "create", "edit", "approve", "export"],
    procurement: ["view", "create", "edit", "approve", "export"],
    inventory: ["view", "create", "edit", "approve", "export"],
    construction: ["view", "create", "edit", "approve", "export"],
    finance: ["view", "create", "edit", "approve", "export"],
    reports: ["view", "export"],
    handover: ["view", "create", "edit", "approve", "export"],
    settings: ["view", "edit", "manage"],
  },
  "Director": {
    overview: ["view", "export"],
    tenders: ["view", "approve", "reject", "export"],
    estimation: ["view", "approve", "reject", "export"],
    contracts: ["view", "approve", "reject", "export"],
    projects: ["view", "approve", "export"],
    engineering: ["view", "export"],
    procurement: ["view", "approve", "export"],
    inventory: ["view", "export"],
    construction: ["view", "export"],
    finance: ["view", "approve", "export"],
    reports: ["view", "export"],
    handover: ["view", "approve", "export"],
    settings: ["view"],
  },
  "Project Director": {
    overview: ["view", "export"],
    tenders: ["view", "create", "edit", "approve", "export"],
    estimation: ["view", "create", "edit", "approve", "export"],
    contracts: ["view", "create", "edit", "approve", "export"],
    projects: ["view", "create", "edit", "approve", "export"],
    engineering: ["view", "create", "edit", "approve", "export"],
    procurement: ["view", "create", "edit", "approve", "export"],
    inventory: ["view", "export"],
    construction: ["view", "create", "edit", "approve", "export"],
    finance: ["view", "approve", "export"],
    reports: ["view", "export"],
    handover: ["view", "create", "edit", "approve", "export"],
    settings: ["view"],
  },
  "Project Manager": {
    overview: ["view", "export"],
    tenders: ["view", "export"],
    estimation: ["view", "create", "edit", "export"],
    contracts: ["view", "export"],
    projects: ["view", "create", "edit", "export"],
    engineering: ["view", "create", "edit", "export"],
    procurement: ["view", "create", "edit", "export"],
    inventory: ["view", "export"],
    construction: ["view", "create", "edit", "approve", "export"],
    finance: ["view", "export"],
    reports: ["view", "export"],
    handover: ["view", "create", "edit", "export"],
    settings: ["view"],
  },
  "Site Engineer": {
    overview: ["view"],
    tenders: [],
    estimation: ["view"],
    contracts: [],
    projects: ["view"],
    engineering: ["view"],
    procurement: ["view", "create"],
    inventory: ["view", "create"],
    construction: ["view", "create", "edit"],
    finance: [],
    reports: ["view"],
    handover: ["view", "create", "edit"],
    settings: [],
  },
  "Procurement Manager": {
    overview: ["view"],
    tenders: ["view"],
    estimation: ["view"],
    contracts: ["view"],
    projects: ["view"],
    engineering: ["view"],
    procurement: ["view", "create", "edit", "delete", "approve", "export"],
    inventory: ["view", "create", "edit", "export"],
    construction: ["view"],
    finance: ["view"],
    reports: ["view", "export"],
    handover: ["view"],
    settings: [],
  },
  "Store Manager": {
    overview: ["view"],
    tenders: [],
    estimation: [],
    contracts: [],
    projects: ["view"],
    engineering: [],
    procurement: ["view"],
    inventory: ["view", "create", "edit", "approve", "export"],
    construction: ["view"],
    finance: [],
    reports: ["view", "export"],
    handover: [],
    settings: [],
  },
  "Finance Manager": {
    overview: ["view", "export"],
    tenders: ["view"],
    estimation: ["view", "export"],
    contracts: ["view", "export"],
    projects: ["view", "export"],
    engineering: [],
    procurement: ["view", "approve"],
    inventory: ["view"],
    construction: ["view"],
    finance: ["view", "create", "edit", "approve", "reject", "export", "manage"],
    reports: ["view", "export"],
    handover: ["view"],
    settings: [],
  },
  "HR Manager": {
    overview: ["view"],
    tenders: [],
    estimation: [],
    contracts: [],
    projects: ["view"],
    engineering: [],
    procurement: [],
    inventory: [],
    construction: ["view"],
    finance: ["view"],
    reports: ["view", "export"],
    handover: [],
    settings: ["view"],
  },
  "Design Engineer": {
    overview: ["view"],
    tenders: ["view"],
    estimation: ["view"],
    contracts: [],
    projects: ["view"],
    engineering: ["view", "create", "edit", "export"],
    procurement: [],
    inventory: [],
    construction: ["view"],
    finance: [],
    reports: ["view"],
    handover: ["view"],
    settings: [],
  },
  "Quality Manager": {
    overview: ["view"],
    tenders: [],
    estimation: [],
    contracts: [],
    projects: ["view"],
    engineering: ["view"],
    procurement: ["view"],
    inventory: ["view", "approve"],
    construction: ["view", "create", "edit", "approve"],
    finance: [],
    reports: ["view", "export"],
    handover: ["view", "create", "edit", "approve"],
    settings: [],
  },
  "Safety Officer": {
    overview: ["view"],
    tenders: [],
    estimation: [],
    contracts: [],
    projects: ["view"],
    engineering: [],
    procurement: [],
    inventory: [],
    construction: ["view", "create", "edit", "approve"],
    finance: [],
    reports: ["view", "export"],
    handover: ["view"],
    settings: [],
  },
  "Client / External Viewer": {
    overview: ["view"],
    tenders: [],
    estimation: [],
    contracts: ["view"],
    projects: ["view"],
    engineering: ["view"],
    procurement: [],
    inventory: [],
    construction: ["view"],
    finance: ["view"],
    reports: ["view"],
    handover: ["view"],
    settings: [],
  },
};

export function hasPermission(role: RoleName, module: ModuleName, action: ActionType): boolean {
  const allowedModules = ROLE_PERMISSIONS[role];
  if (!allowedModules) return false;
  const allowedActions = allowedModules[module];
  if (!allowedActions) return false;
  return allowedActions.includes(action);
}
