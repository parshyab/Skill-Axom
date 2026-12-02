import Link from "next/link";
import { type ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-muga text-surface hover:bg-[#e0b85a] font-semibold shadow-lg shadow-muga/20",
  secondary: "bg-tea text-surface hover:bg-tea-dark font-semibold",
  ghost:
    "bg-white/5 text-rice border border-border hover:border-tea/50 hover:bg-white/10",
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
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-center text-sm transition-colors motion-safe:transition-opacity md:text-base ${styles[variant]} ${className}`}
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
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors motion-safe:transition-opacity disabled:opacity-50 md:text-base ${styles[variant]} ${className}`}
      {...props}
    />
  );
}