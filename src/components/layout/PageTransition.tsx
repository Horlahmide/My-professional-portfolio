"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { type ReactNode, useState } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [transitionCount, setTransitionCount] = useState(0);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setTransitionCount((count) => count + 1);
  }

  if (transitionCount === 0 || prefersReducedMotion) {
    return <div className="flex min-h-0 flex-1 flex-col">{children}</div>;
  }

  return (
    <motion.div
      key={transitionCount}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: 0.34,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex min-h-0 flex-1 flex-col"
    >
      {children}
    </motion.div>
  );
}
