import * as React from "react";
import { cn } from "@/lib/utils";

/** Raised card surface used across sections. */
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative overflow-hidden rounded-2xl border border-border bg-card shadow-card",
      className,
    )}
    {...props}
  />
));
Card.displayName = "Card";

export { Card };
