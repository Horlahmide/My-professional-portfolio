import type { ReactNode } from "react";
import { BottomDock } from "@/components/layout/BottomDock";
import { PageTransition } from "@/components/layout/PageTransition";
import { StairTransition } from "@/components/layout/StairTransition";
import { TopBar } from "@/components/layout/TopBar";

interface ViewportFrameProps {
  children: ReactNode;
}

export function ViewportFrame({ children }: ViewportFrameProps) {
  return (
    <div className="grain-canvas relative flex min-h-dvh w-full flex-col overflow-x-clip lg:h-dvh lg:overflow-hidden">
      <div className="grain-overlay fixed inset-0 z-0" aria-hidden="true" />

      <TopBar />

      <main
        id="main-content"
        className="relative z-10 flex min-h-0 flex-1 flex-col px-5 pb-28 pt-2 sm:px-10 sm:pb-28 sm:pt-3"
      >
        <PageTransition>{children}</PageTransition>
      </main>

      <StairTransition />
      <BottomDock />
    </div>
  );
}
