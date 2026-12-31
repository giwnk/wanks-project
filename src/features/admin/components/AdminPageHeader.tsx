import React from "react";
import { cn } from "@/lib/utils";

interface AdminPageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export default function AdminPageHeader({
  title,
  description,
  action,
  className,
}: AdminPageHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b-2 border-border pb-4 mb-6",
        className,
      )}
    >
      <div className="space-y-1">
        <h1 className="font-chillax text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-foreground leading-none">
          {title}
        </h1>
        {description ? (
          <p className="text-sm text-muted-foreground font-sans">
            {description}
          </p>
        ) : null}
      </div>

      {action ? (
        <div className="flex items-center gap-2 shrink-0">{action}</div>
      ) : null}
    </header>
  );
}
