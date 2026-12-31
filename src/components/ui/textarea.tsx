import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-24 w-full rounded-none border-2 border-border bg-card px-3 py-2.5 text-sm font-serif text-foreground shadow-retro transition-all outline-none placeholder:font-serif placeholder:text-sm placeholder:text-muted-foreground/70 focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-retro-md focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/30",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
