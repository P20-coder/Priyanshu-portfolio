import type { ReactNode } from "react";
import { useLenis } from "@/hooks/useLenis";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  useLenis();

  return (
    <div id="top" className="relative min-h-screen bg-base font-body text-text-primary antialiased">
      {/* Ambient background layers */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-grid-pattern bg-grid opacity-60 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,black_30%,transparent_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-20 bg-radial-fade" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-noise opacity-[0.03]" />

      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
