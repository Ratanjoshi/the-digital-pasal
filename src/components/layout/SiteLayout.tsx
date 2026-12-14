import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
