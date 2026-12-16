"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { CaretLeftIcon, CaretRightIcon, ImageBrokenIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { isRenderableImageSrc } from "@/lib/storage";

interface CarouselImageProps {
  images: string[];
  title?: string;
  maxImages?: number;
  className?: string;
}

export default function CarouselImage({
  images,
  title = "Project",
  maxImages = 5,
  className,
}: CarouselImageProps) {
  const safeImages = Array.isArray(images) ? images : [];
  const displayImages = safeImages
    .filter(
      (src): src is string => typeof src === "string" && src.trim().length > 0,
    )
    .slice(0, maxImages);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const total = displayImages.length;
  const activeIndex = total > 0 ? Math.min(currentIndex, total - 1) : 0;

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= total - 1 ? 0 : prev + 1));
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  if (total === 0) return null;

  const currentSrc = displayImages[activeIndex];
  const isCurrentFailed =
    Boolean(failedImages[activeIndex]) || !isRenderableImageSrc(currentSrc);
  const isCurrentLoaded = Boolean(loadedImages[activeIndex]);

  return (
    <div
      className={cn("flex flex-col gap-3 outline-none", className)}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} image gallery`}
    >
      {/* Main Image Frame */}
      <div className="relative border-2 border-border bg-card shadow-retro overflow-hidden">
        <div className="relative w-full aspect-video bg-muted/20 flex items-center justify-center">
          {/* Loading Skeleton while active image is still fetching */}
          {!isCurrentLoaded && !isCurrentFailed && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted/30 animate-pulse pointer-events-none">
              <span className="font-mono text-xs text-muted-foreground">
                Loading image...
              </span>
            </div>
          )}

          {/* Render all slides (max 5) so adjacent slides preload and switch instantly */}
          {displayImages.map((src, idx) => {
            const isActive = idx === activeIndex;
            const isValid = isRenderableImageSrc(src);
            const isFailed = Boolean(failedImages[idx]) || !isValid;

            if (isFailed) {
              if (!isActive) return null;
              return (
                <div
                  key={`${src}-${idx}`}
                  className="relative z-10 flex flex-col items-center justify-center gap-2 text-muted-foreground p-6"
                >
                  <ImageBrokenIcon size={36} weight="bold" />
                  <span className="font-mono text-xs">Gagal memuat gambar</span>
                </div>
              );
            }

            return (
              <Image
                key={`${src}-${idx}`}
                src={src}
                alt={`${title} screenshot ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 896px"
                priority={idx === 0}
                loading="eager"
                unoptimized
                aria-hidden={!isActive}
                className={cn(
                  "object-contain p-2 transition-opacity duration-200",
                  isActive
                    ? "opacity-100 z-10"
                    : "opacity-0 pointer-events-none z-0",
                )}
                onLoad={() =>
                  setLoadedImages((prev) =>
                    prev[idx] ? prev : { ...prev, [idx]: true },
                  )
                }
                onError={() =>
                  setFailedImages((prev) =>
                    prev[idx] ? prev : { ...prev, [idx]: true },
                  )
                }
              />
            );
          })}
        </div>

        {/* Navigation Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 size-9 flex items-center justify-center border-2 border-border bg-background/90 text-foreground shadow-retro-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
            >
              <CaretLeftIcon size={18} weight="bold" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 size-9 flex items-center justify-center border-2 border-border bg-background/90 text-foreground shadow-retro-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
            >
              <CaretRightIcon size={18} weight="bold" />
            </button>
          </>
        )}
      </div>

      {/* Minimalist Indicators & Counter */}
      {total > 1 && (
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2" role="tablist" aria-label="Slide indicators">
            {displayImages.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to image ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={cn(
                    "h-2.5 border-2 border-border transition-all cursor-pointer",
                    isActive
                      ? "w-7 bg-primary"
                      : "w-2.5 bg-muted hover:bg-muted-foreground/40"
                  )}
                />
              );
            })}
          </div>
          <span className="font-mono text-xs font-semibold text-muted-foreground">
            {activeIndex + 1} / {total}
          </span>
        </div>
      )}
    </div>
  );
}
