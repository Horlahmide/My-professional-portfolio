"use client";

import { m, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [transitionCount, setTransitionCount] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setTransitionCount((count) => count + 1);
  }

  if (transitionCount === 0 || prefersReducedMotion) {
    return <div className="flex min-h-0 flex-1 flex-col">{children}</div>;
  }

  return (
    <m.div
      key={transitionCount}
      initial={{ opacity: 0, y: isDesktop ? 8 : 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: isDesktop ? 0.22 : 0.16,
        delay: isDesktop ? 0.16 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex min-h-0 flex-1 flex-col"
    >
      {children}
    </m.div>
  );
}