"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { WarningCircleIcon, XIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

interface ConfirmDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  confirmLabel?: string;
  isPending?: boolean;
  onConfirm: () => void;
}

export default function ConfirmDeleteDialog({
  open,
  onOpenChange,
  title = "Delete Item?",
  description = "This action cannot be undone. The selected data will be permanently removed.",
  confirmLabel = "Delete",
  isPending = false,
  onConfirm,
}: ConfirmDeleteDialogProps) {
  useEffect(() => {
    if (!open || isPending) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, isPending, onOpenChange]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-foreground/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
      aria-describedby="confirm-delete-description"
      onClick={() => {
        if (!isPending) onOpenChange(false);
      }}
    >
      <div
        className="w-full max-w-md bg-card border-2 border-border shadow-retro-md rounded-none p-5 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center border-2 border-border bg-destructive/15 text-destructive">
              <WarningCircleIcon className="size-5" weight="bold" />
            </div>
            <div className="space-y-1">
              <h2
                id="confirm-delete-title"
                className="font-chillax text-base font-extrabold uppercase tracking-wide text-foreground leading-tight"
              >
                {title}
              </h2>
              <p
                id="confirm-delete-description"
                className="text-sm text-muted-foreground"
              >
                {description}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
            aria-label="Close dialog"
            className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-50"
          >
            <XIcon className="size-4" weight="bold" />
          </button>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t-2 border-border">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
            className="border-2 border-border font-chillax font-bold uppercase"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={isPending}
            onClick={onConfirm}
            className="border-2 border-border bg-destructive text-destructive-foreground hover:bg-destructive/90 font-chillax font-bold uppercase shadow-retro"
          >
            {isPending ? "Deleting..." : confirmLabel}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
