"use client";

import Link from "next/link";
import { ArrowUpRightIcon, type Icon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: number;
  icon: Icon;
  href: string;
  highlight?: boolean;
  subtitle?: string;
}

export default function StatsCard({
  title,
  value,
  href,
  icon: IconComponent,
  highlight = false,
  subtitle,
}: StatsCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group block border-2 border-border bg-card p-5 rounded-none shadow-retro transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-retro-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        highlight && "bg-accent/30",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center border-2 border-border shadow-retro transition-colors",
            highlight
              ? "bg-primary text-primary-foreground"
              : "bg-accent text-accent-foreground group-hover:bg-primary group-hover:text-primary-foreground",
          )}
        >
          <IconComponent className="size-5" weight={highlight ? "fill" : "bold"} />
        </div>

        <div className="flex items-center gap-1.5">
          {highlight ? (
            <span className="border border-border bg-primary px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase text-primary-foreground">
              New
            </span>
          ) : null}
          <ArrowUpRightIcon
            className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
            weight="bold"
          />
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
          {title}
        </p>
        <p className="font-chillax text-3xl font-extrabold leading-none text-foreground tabular-nums">
          {value.toLocaleString("en-US")}
        </p>
        {subtitle ? (
          <p className="pt-0.5 text-xs text-muted-foreground truncate">
            {subtitle}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
