import Link from "next/link";
import { type ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-muga text-ink hover:bg-[#b8921f] font-semibold shadow-sm",
  secondary:
    "bg-tea text-white hover:bg-tea-dark font-semibold",
  ghost: "bg-white text-tea border border-mist hover:border-tea",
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
      className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-center transition-colors motion-safe:transition-opacity ${styles[variant]} ${className}`}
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
      className={`inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold transition-colors motion-safe:transition-opacity disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    />
  );
}