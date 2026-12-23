import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type GlassVariant = "primary" | "secondary" | "icon";
type GlassSize = "sm" | "md";

function getGlassClasses(variant: GlassVariant, size: GlassSize, extra?: string) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none";

  const variantClass =
    variant === "primary"
      ? "glass-btn-primary"
      : "glass-btn-secondary";

  const sizeClass =
    variant === "icon"
      ? size === "sm"
        ? "h-10 w-10 p-0 text-xs sm:h-8 sm:w-8"
        : "h-11 w-11 p-0 text-sm sm:h-10 sm:w-10"
      : size === "sm"
        ? "min-h-10 px-3.5 py-2 text-xs sm:min-h-0 sm:py-1.5"
        : "min-h-11 px-5 py-2.5 text-xs sm:min-h-0 sm:px-6 sm:py-2.5 sm:text-sm";

  return `${base} ${variantClass} ${sizeClass}${extra ? ` ${extra}` : ""}`;
}

interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GlassVariant;
  size?: GlassSize;
  children: ReactNode;
}

export function GlassButton({
  variant = "secondary",
  size = "md",
  className,
  type = "button",
  children,
  ...rest
}: GlassButtonProps) {
  return (
    <button
      type={type}
      className={getGlassClasses(variant, size, className)}
      {...rest}
    >
      {children}
    </button>
  );
}

interface GlassLinkProps {
  href: string;
  variant?: GlassVariant;
  size?: GlassSize;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

export function GlassLink({
  href,
  variant = "secondary",
  size = "md",
  className,
  children,
  "aria-label": ariaLabel,
}: GlassLinkProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={getGlassClasses(variant, size, className)}
    >
      {children}
    </Link>
  );
}

interface GlassAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: GlassVariant;
  size?: GlassSize;
  children: ReactNode;
}

export function GlassAnchor({
  variant = "secondary",
  size = "md",
  className,
  children,
  ...rest
}: GlassAnchorProps) {
  return (
    <a className={getGlassClasses(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
