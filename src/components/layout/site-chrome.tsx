"use client";

import { ActiveSectionProvider } from "@/components/layout/active-section-provider";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import Minimap from "@/components/layout/minimap";

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ActiveSectionProvider>
      <Header />
      <Minimap />
      {children}
      <Footer />
    </ActiveSectionProvider>
  );
}
