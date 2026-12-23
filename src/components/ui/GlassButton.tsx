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
        ? "h-8 w-8 p-0 text-xs"
        : "h-10 w-10 p-0 text-sm"
      : size === "sm"
        ? "px-3.5 py-1.5 text-xs"
        : "px-5 py-2.5 text-xs sm:px-6 sm:py-2.5 sm:text-sm";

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
