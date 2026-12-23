"use client";

import { m, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const COLUMNS = 6;
const COLUMN_INDICES = Array.from({ length: COLUMNS }, (_, i) => i);

export function StairTransition() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [transitionCount, setTransitionCount] = useState(0);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setTransitionCount((count) => count + 1);
  }

  // Skip on initial cold load (instant LCP) and when reduced motion is enabled
  if (transitionCount === 0 || prefersReducedMotion) {
    return null;
  }

  return (
    <div
      key={transitionCount}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 hidden grid-cols-6 overflow-hidden sm:grid"
    >
      {COLUMN_INDICES.map((index) => {
        // Right-to-left stagger (rightmost column leads)
        const reverseIndex = COLUMNS - 1 - index;
        return (
          <m.div
            key={index}
            initial={{ y: "100%" }}
            animate={{ y: ["100%", "0%", "0%", "100%"] }}
            transition={{
              duration: 0.42,
              delay: reverseIndex * 0.025,
              times: [0, 0.42, 0.56, 1],
              ease: [0.76, 0, 0.24, 1],
            }}
            className="h-full w-full will-change-transform"
            style={{ backgroundColor: "var(--stair-bg)" }}
          />
        );
      })}
    </div>
  );
}