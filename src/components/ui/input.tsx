import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-none border-2 border-border bg-card px-3 py-2 text-sm font-serif text-foreground shadow-retro transition-all outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:font-mono file:text-xs file:font-bold file:text-foreground placeholder:font-serif placeholder:text-xs placeholder:text-muted-foreground/70 focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-retro-md focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/30",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
