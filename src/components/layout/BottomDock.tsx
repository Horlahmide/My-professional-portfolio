"use client";

import {
  FolderKanban,
  Home,
  Mail,
  Moon,
  Sun,
  User,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/content/profile";
import {
  type MotionValue,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  type ReactNode,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";

const emptySubscribe = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

const PAGE_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/about", label: "About", icon: User },
  { href: "/contact", label: "Contact", icon: Mail },
] as const;

const SOCIAL_ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
} as const;

const SOCIAL_LINKS = PROFILE.socials.map((social) => ({
  ...social,
  icon: SOCIAL_ICON_MAP[social.id],
}));

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface DockItemWrapperProps {
  mouseX: MotionValue<number>;
  label: string;
  active?: boolean;
  children: ReactNode;
}

function DockItemWrapper({
  mouseX,
  label,
  active = false,
  children,
}: DockItemWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const centerXRef = useRef<number | null>(null);

  useEffect(() => {
    const measure = () => {
      const bounds = ref.current?.getBoundingClientRect();
      centerXRef.current = bounds ? bounds.x + bounds.width / 2 : null;
    };
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, []);

  const distance = useTransform(mouseX, (val) => {
    if (!Number.isFinite(val)) return Infinity;
    const centerX = centerXRef.current;
    if (centerX === null) return Infinity;
    return val - centerX;
  });

  // GPU-composited scale + slight lift (avoids per-frame width/height reflows)
  const scaleSync = useTransform(distance, [-110, 0, 110], [1, 1.32, 1]);
  const liftSync = useTransform(distance, [-110, 0, 110], [0, -6, 0]);

  const scale = useSpring(scaleSync, {
    mass: 0.1,
    stiffness: 200,
    damping: 15,
  });
  const y = useSpring(liftSync, {
    mass: 0.1,
    stiffness: 200,
    damping: 15,
  });

  return (
    <m.div
      ref={ref}
      style={{ scale, y }}
      className="group relative flex h-11 w-11 shrink-0 origin-bottom items-center justify-center will-change-transform sm:h-10 sm:w-10"
    >
      {/* Top Tooltip (desktop hover & keyboard focus-visible only) */}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1.5 scale-95 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-xs font-medium text-canvas opacity-0 shadow-md transition-all duration-150 sm:group-hover:translate-y-0 sm:group-hover:scale-100 sm:group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:scale-100 group-has-[:focus-visible]:opacity-100"
      >
        {label}
      </span>

      {children}

      {active && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 h-1 w-1 rounded-full bg-accent"
        />
      )}
    </m.div>
  );
}

export function BottomDock() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(Infinity);
  const canMagnifyRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 640px)",
    );
    const sync = () => {
      canMagnifyRef.current = mq.matches;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !canMagnifyRef.current) return;
    mouseX.set(e.clientX);
  };

  const handleMouseLeave = () => {
    mouseX.set(Infinity);
  };

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const themeLabel = hydrated
    ? resolvedTheme === "dark"
      ? "Light mode"
      : "Dark mode"
    : "Toggle theme";

  const chipBase =
    "flex h-full w-full items-center justify-center rounded-full border transition-colors duration-150";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 flex justify-center px-2 sm:px-3">
      <nav
        aria-label="Primary navigation"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-panel pointer-events-auto flex h-14 items-center gap-0.5 rounded-full px-1.5 py-1.5 sm:items-end sm:gap-2 sm:px-2.5 sm:py-2"
      >
        {/* Group 1: Internal Page Routes */}
        {PAGE_LINKS.map(({ href, label, icon: Icon }) => {
          const active = isRouteActive(pathname, href);
          return (
            <DockItemWrapper
              key={href}
              mouseX={mouseX}
              label={label}
              active={active}
            >
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={`${chipBase} ${
                  active
                    ? "border-accent text-accent"
                    : "border-border-subtle text-body hover:border-border-strong hover:text-ink"
                }`}
                style={{ backgroundColor: "var(--chip-bg)" }}
              >
                <Icon
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                />
              </Link>
            </DockItemWrapper>
          );
        })}

        {/* Divider */}
        <div
          aria-hidden="true"
          className="mx-0.5 my-auto h-6 w-px shrink-0 bg-border-subtle"
        />

        {/* Group 2: External Social Links */}
        {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
          <DockItemWrapper key={href} mouseX={mouseX} label={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in new tab)`}
              className={`${chipBase} border-border-subtle text-body hover:border-border-strong hover:text-ink`}
              style={{ backgroundColor: "var(--chip-bg)" }}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </DockItemWrapper>
        ))}

        {/* Divider */}
        <div
          aria-hidden="true"
          className="mx-0.5 my-auto h-6 w-px shrink-0 bg-border-subtle"
        />

        {/* Group 3: Theme Toggle (pure CSS icon swap for zero hydration flash) */}
        <DockItemWrapper mouseX={mouseX} label={themeLabel}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            className={`${chipBase} cursor-pointer border-border-subtle text-body hover:border-border-strong hover:text-ink`}
            style={{ backgroundColor: "var(--chip-bg)" }}
          >
            <Sun
              className="hidden h-[18px] w-[18px] dark:block"
              aria-hidden="true"
            />
            <Moon
              className="block h-[18px] w-[18px] dark:hidden"
              aria-hidden="true"
            />
          </button>
        </DockItemWrapper>
      </nav>
    </div>
  );
}