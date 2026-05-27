"use client";

import { createContext, useContext } from "react";
import { SECTION_IDS } from "@/config/site-nav";
import { useActiveSection } from "@/lib/use-active-section";

const ActiveSectionContext = createContext<string | null>(null);

export function ActiveSectionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <ActiveSectionContext.Provider value={activeId}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSectionId() {
  return useContext(ActiveSectionContext);
}
