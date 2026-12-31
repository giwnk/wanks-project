"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowsClockwiseIcon,
  FilePdfIcon,
  SpinnerGapIcon,
  TrashIcon,
  UploadSimpleIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { StorageFolder } from "@/shared/constants/storage.constant";
import { cn } from "@/lib/utils";
import { uploadFileMedia } from "../services/storage.actions";

interface ImageUploaderProps {
  value?: string | null;
  onChange: (url: string) => void;
  folder: StorageFolder;
  accept?: string;
  label?: string;
  helperText?: string;
  disabled?: boolean;
  className?: string;
}

export default function ImageUploader({
  value,
  onChange,
  folder,
  accept = "image/jpeg,image/png,image/webp,image/avif",
  label = "Upload File",
  helperText = "JPG, PNG, WebP, or AVIF (max 2 MB)",
  disabled = false,
  className,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const isPdfUrl = Boolean(value && value.toLowerCase().endsWith(".pdf"));

  const handleTrigger = () => {
    if (disabled || isUploading) return;
    inputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setIsUploading(true);
    try {
      const res = await uploadFileMedia(formData, folder);
      if (!res.success || !res.data) {
        toast.error(res.error || "Gagal mengunggah file.");
        return;
      }

      onChange(res.data.url);
      toast.success("File berhasil diunggah.");
    } catch {
      toast.error("Terjadi kesalahan saat mengunggah file.");
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    if (disabled || isUploading) return;
    onChange("");
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      {label ? (
        <span className="block text-xs font-mono font-bold uppercase tracking-wider text-foreground">
          {label}
        </span>
      ) : null}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        disabled={disabled || isUploading}
        className="hidden"
      />

      {value ? (
        <div className="border-2 border-border bg-card shadow-retro p-3 space-y-3">
          {isPdfUrl ? (
            <div className="flex items-center gap-3 p-3 border-2 border-border bg-background">
              <FilePdfIcon className="size-8 shrink-0 text-destructive" weight="bold" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-mono font-bold uppercase text-foreground">
                  PDF Uploaded
                </p>
                <a
                  href={value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary underline truncate block"
                >
                  {value}
                </a>
              </div>
            </div>
          ) : (
            <div className="relative aspect-video w-full overflow-hidden border-2 border-border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt={label}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={disabled || isUploading}
              onClick={handleTrigger}
              className="border-2 border-border font-chillax font-bold uppercase"
            >
              {isUploading ? (
                <SpinnerGapIcon className="size-3.5 animate-spin" weight="bold" />
              ) : (
                <ArrowsClockwiseIcon className="size-3.5" weight="bold" />
              )}
              <span>{isUploading ? "Uploading..." : "Replace"}</span>
            </Button>

            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={disabled || isUploading}
              onClick={handleRemove}
              className="border-2 border-border font-chillax font-bold uppercase"
            >
              <TrashIcon className="size-3.5" weight="bold" />
              <span>Remove</span>
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleTrigger}
          disabled={disabled || isUploading}
          className="w-full border-2 border-dashed border-border bg-background hover:bg-accent/50 transition-colors p-6 flex flex-col items-center justify-center gap-2 text-center disabled:opacity-60 disabled:pointer-events-none"
        >
          {isUploading ? (
            <SpinnerGapIcon className="size-6 animate-spin text-foreground" weight="bold" />
          ) : (
            <UploadSimpleIcon className="size-6 text-foreground" weight="bold" />
          )}
          <span className="font-chillax text-xs font-extrabold uppercase tracking-wide text-foreground">
            {isUploading ? "Uploading..." : "Click to Upload"}
          </span>
          {helperText ? (
            <span className="text-[11px] font-mono text-muted-foreground">
              {helperText}
            </span>
          ) : null}
        </button>
      )}
    </div>
  );
}
