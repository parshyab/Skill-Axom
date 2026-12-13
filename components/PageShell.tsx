import type { ReactNode } from "react";

/** Standard horizontal padding and top offset under fixed header. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell mx-auto w-full min-w-0 max-w-[1120px] px-4 pb-16 pt-[calc(4.75rem+env(safe-area-inset-top,0px))] sm:px-5 md:px-8 md:pb-20 md:pt-28">
      {children}
    </div>
  );
}