"use client";

import React from "react";
import {
  ArrowClockwiseIcon,
  TrayIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AdminStateBoxProps {
  variant: "empty" | "error";
  title: string;
  description?: string;
  onRetry?: () => void;
  action?: React.ReactNode;
  className?: string;
}

export default function AdminStateBox({
  variant,
  title,
  description,
  onRetry,
  action,
  className,
}: AdminStateBoxProps) {
  const isError = variant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={cn(
        "flex flex-col items-center justify-center gap-3 border-2 border-dashed border-border bg-background/60 p-6 text-center rounded-none",
        className,
      )}
    >
      <div
        className={cn(
          "flex size-11 items-center justify-center border-2 border-border shadow-retro",
          isError
            ? "bg-destructive/15 text-destructive"
            : "bg-accent text-accent-foreground",
        )}
      >
        {isError ? (
          <WarningCircleIcon className="size-5" weight="bold" />
        ) : (
          <TrayIcon className="size-5" weight="bold" />
        )}
      </div>

      <div className="space-y-1 max-w-sm">
        <h3 className="font-chillax text-sm font-extrabold uppercase tracking-wide text-foreground">
          {title}
        </h3>
        {description ? (
          <p className="text-xs text-muted-foreground leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>

      {onRetry || action ? (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {onRetry ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="border-2 border-border bg-card hover:bg-accent font-chillax font-bold uppercase shadow-retro"
            >
              <ArrowClockwiseIcon className="size-3.5" weight="bold" />
              <span>Try Again</span>
            </Button>
          ) : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}