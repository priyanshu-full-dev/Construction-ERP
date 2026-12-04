"use client";

import React, { useState, useEffect, createContext, useContext } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { ClientGuideNote } from "./client-guide-note";
import { RoleName } from "@/lib/permissions/rbac";

interface AppContextType {
  currentProject: string;
  setCurrentProject: (id: string) => void;
  currentRole: RoleName;
  setCurrentRole: (role: RoleName) => void;
}

const AppContext = createContext<AppContextType>({
  currentProject: "proj-01",
  setCurrentProject: () => {},
  currentRole: "Project Director",
  setCurrentRole: () => {},
});

export const useApp = () => useContext(AppContext);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [currentProject, setCurrentProject] = useState("proj-01");
  const [currentRole, setCurrentRole] = useState<RoleName>("Project Director");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  return (
    <AppContext.Provider
      value={{
        currentProject,
        setCurrentProject,
        currentRole,
        setCurrentRole,
      }}
    >
      <div className="flex min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
        <Sidebar
          currentRole={currentRole}
          onRoleChange={(role) => setCurrentRole(role as RoleName)}
          mobileOpen={mobileNavOpen}
          onMobileClose={() => setMobileNavOpen(false)}
        />
        <div className="flex-1 flex flex-col min-w-0">
          <Header
            currentProject={currentProject}
            onProjectChange={setCurrentProject}
            onOpenMobileMenu={() => setMobileNavOpen(true)}
          />
          <main className="flex-1 p-3 sm:p-6 md:p-8 pb-24 max-w-7xl w-full mx-auto space-y-5 sm:space-y-6">
            {children}
          </main>
        </div>
        <ClientGuideNote />
      </div>
    </AppContext.Provider>
  );
}
