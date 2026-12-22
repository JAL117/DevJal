import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Una tecla dibujada, como en la paleta de comandos. */
export function Kbd({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <kbd
      className={cn(
        "inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-border bg-linear-to-b from-card to-muted px-1.5 font-sans text-xs font-medium text-muted-foreground shadow-[inset_0_-1px_0_var(--border)]",
        className,
      )}
    >
      {children}
    </kbd>
  );
}
