import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "navy" | "light";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  /** Orange with navy text: the main call to action. */
  primary: "bg-orange text-navy shadow-sm shadow-orange/30 hover:bg-orange-400",
  /** Outlined, for use on light backgrounds. */
  secondary: "border border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-navy-50",
  ghost: "text-navy hover:bg-navy-50",
  navy: "bg-navy text-white hover:bg-navy-800",
  /** Outlined, for use on navy backgrounds. */
  light: "border border-white/25 text-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    variant?: Variant;
    size?: Size;
  };

/** A link styled as a button, for navigation CTAs. */
export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses({ variant, size, className })} {...props} />;
}
