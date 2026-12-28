"use client";

import { Separator } from "@/components/ui/separator";
import { useGetTechStack } from "../hooks/useGetTechStack";
import TechStackCard from "./TechStackCard";
import { ArrowUpRightIcon, CpuIcon } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import SubHeader from "@/components/SubHeader";
import { cn } from "@/lib/utils";
import { TechStackSectionLoadingState } from "@/components/loading-state-components";

interface TechStackSectionProps {
  variant?: "home" | "about";
}

export default function TechStackSection({
  variant = "home",
}: TechStackSectionProps) {
  const isHome = variant === "home";
  const { data, isLoading, error } = useGetTechStack(isHome);

  if (isLoading) {
    return (
      <TechStackSectionLoadingState isHome={isHome} count={isHome ? 4 : 8} />
    );
  }

  if (error) {
    if (isHome) {
      return (
        <div className="my-4 mx-4 sm:mx-10 lg:mx-20 p-4 font-mono text-xs text-destructive">
          Error loading tech stack
        </div>
      );
    }

    return (
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <CpuIcon weight="fill" className="text-secondary size-5" />
          <h2 className="text-xl sm:text-2xl font-bold font-sans">
            Tech Stack & Tools
          </h2>
        </div>
        <Separator />
        <div className="bg-card border-2 border-border p-4 shadow-retro text-destructive font-mono text-xs font-bold">
          Gagal memuat tech stack: {error.message}
        </div>
      </section>
    );
  }

  if (isHome) {
    return (
      <section className="my-6 sm:my-8 mx-4 sm:mx-10 lg:mx-20 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <SubHeader iconName="LightningIcon" title="Core Tech Stack" />

          <Link
            href="/about-me#tech-stack"
            className={cn(
              buttonVariants({ variant: "link" }),
              "text-accent-foreground cursor-pointer text-sm flex items-center gap-1",
            )}
          >
            <span>View Full Tech Stack</span>
            <ArrowUpRightIcon />
          </Link>
        </div>
        <Separator />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data?.map((techStack) => (
            <TechStackCard key={techStack.id} {...techStack} />
          ))}
        </div>
      </section>
    );
  }

  const sortedTechStack = data
    ? [...data].sort((a, b) => Number(b.is_core) - Number(a.is_core))
    : [];

  return (
    <section id="tech-stack" className="flex flex-col gap-3 scroll-mt-20">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <SubHeader title="Tech Stack" iconName="StackIcon" />
      </div>
      <Separator />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sortedTechStack.map((techStack) => (
          <TechStackCard key={techStack.id} {...techStack} showCoreBadge />
        ))}
      </div>
    </section>
  );
}
