import Link from "next/link";
import { type ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "inline-flex items-center justify-center gap-2 bg-rice text-surface hover:bg-white/90 font-medium shadow-[0_8px_30px_rgba(0,0,0,0.35)]",
  secondary:
    "inline-flex items-center justify-center gap-2 bg-white/10 text-rice hover:bg-white/15 font-medium border border-border",
  ghost:
    "inline-flex items-center justify-center gap-2 bg-transparent text-rice border border-white/20 hover:border-white/40 hover:bg-white/5",
};

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      href={href}
      className={`rounded-xl px-5 py-3 text-[13px] transition-all md:text-sm ${styles[variant]} ${className}`}
      {...props}
    />
  );
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button
      className={`rounded-xl px-5 py-3 text-[13px] font-medium transition-all disabled:opacity-50 md:text-sm ${styles[variant]} ${className}`}
      {...props}
    />
  );
}