import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/top-bar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-0 size-[34rem] rounded-full bg-coral/14 blur-3xl" />
        <div className="absolute right-[-10rem] top-[-8rem] size-[42rem] rounded-full bg-gold/16 blur-3xl" />
        <div className="absolute bottom-[-12rem] left-[28%] size-[38rem] rounded-full bg-sage/16 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(15,79,75,0.07)_1px,transparent_0)] [background-size:34px_34px]" />
      </div>
      <Sidebar />
      <div className="relative min-h-screen lg:pl-80">
        <TopBar />
        <main className="mx-auto w-full max-w-[1440px] px-4 pb-10 pt-5 sm:px-6 lg:px-10 lg:pb-14 lg:pt-8">
          {children}
        </main>
      </div>
    </div>
  );
}
