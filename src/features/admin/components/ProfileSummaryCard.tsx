"use client";

import Link from "next/link";
import {
  BriefcaseIcon,
  CertificateIcon,
  CheckCircleIcon,
  FoldersIcon,
  PencilSimpleIcon,
  PlusIcon,
  UserCircleIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetProfile } from "@/features/profile/hooks/useGetProfile";
import AdminStateBox from "./AdminStateBox";

const QUICK_ACTIONS = [
  {
    label: "New Project",
    href: "/admin-dashboard/projects/new",
    icon: FoldersIcon,
    isCreate: true,
  },
  {
    label: "Add Certificate",
    href: "/admin-dashboard/certificates",
    icon: CertificateIcon,
    isCreate: true,
  },
  {
    label: "Add Experience",
    href: "/admin-dashboard/experiences",
    icon: BriefcaseIcon,
    isCreate: true,
  },
  {
    label: "Edit Profile",
    href: "/admin-dashboard/profile",
    icon: PencilSimpleIcon,
    isCreate: false,
  },
] as const;

export default function ProfileSummaryCard() {
  const { data: profile, isLoading, isError, refetch } = useGetProfile();
  const hasResume = Boolean(profile?.resume_url?.trim());

  return (
    <div className="flex h-full flex-col gap-6">
      {/* Profile Readiness Card */}
      <section className="border-2 border-border bg-card shadow-retro p-5 rounded-none space-y-4">
        <div className="flex items-center justify-between gap-2 border-b-2 border-border pb-3">
          <h3 className="font-chillax text-lg font-extrabold uppercase tracking-wide text-foreground leading-none">
            Profile Readiness
          </h3>
          <Link
            href="/admin-dashboard/profile"
            className="inline-flex items-center gap-1.5 border-2 border-border bg-background px-2.5 py-1 text-[11px] font-chillax font-bold uppercase text-foreground shadow-retro hover-retro-lift hover:bg-accent hover:text-accent-foreground"
          >
            <PencilSimpleIcon className="size-3.5" weight="bold" />
            <span>Edit</span>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex items-center gap-4">
            <Skeleton className="size-16 shrink-0 rounded-none border-2 border-border" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-40 rounded-none border-2 border-border" />
              <Skeleton className="h-4 w-full rounded-none border-2 border-border" />
              <Skeleton className="h-6 w-24 rounded-none border-2 border-border" />
            </div>
          </div>
        ) : isError || !profile ? (
          <AdminStateBox
            variant="error"
            title="Failed to load profile"
            description="Could not retrieve your public profile summary."
            onRetry={() => refetch()}
          />
        ) : (
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              {profile.avatar_url ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  className="size-16 shrink-0 border-2 border-border object-cover shadow-retro bg-muted"
                />
              ) : (
                <div className="flex size-16 shrink-0 items-center justify-center border-2 border-border bg-accent text-accent-foreground shadow-retro">
                  <UserCircleIcon className="size-8" weight="bold" />
                </div>
              )}

              <div className="min-w-0 flex-1 space-y-1">
                <p className="font-sans text-base font-extrabold text-foreground truncate">
                  {profile.full_name}
                </p>
                <p className="text-base font-medium font-serif text-muted-foreground line-clamp-2">
                  {profile.status_message?.trim() || "No active status set"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-2 border-border bg-background px-3 py-2.5">
              <span className="font-mono text-xs font-bold uppercase text-foreground">
                Resume / CV
              </span>
              {hasResume ? (
                <Badge variant="secondary">
                  <CheckCircleIcon weight="bold" />
                  <span>CV Ready</span>
                </Badge>
              ) : (
                <Badge variant="destructive">
                  <WarningCircleIcon weight="bold" />
                  <span>CV Missing</span>
                </Badge>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Quick Actions Card */}
      <section className="flex-1 border-2 border-border bg-card shadow-retro p-5 rounded-none space-y-4">
        <div className="border-b-2 border-border pb-3">
          <h3 className="font-chillax text-lg font-extrabold uppercase tracking-wide text-foreground leading-none">
            Quick Actions
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                href={action.href}
                className="group flex items-center gap-3 hover:transition-all border-2 border-border bg-background p-3 shadow-retro hover-retro-lift hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <div className="flex size-8 shrink-0 items-center justify-center border-2 border-border bg-accent text-accent-foreground group-hover:bg-card group-hover:text-foreground">
                  <Icon className="size-4" weight="bold" />
                </div>
                <div className="flex items-center gap-1 min-w-0">
                  {action.isCreate ? (
                    <PlusIcon className="size-3.5 shrink-0" weight="bold" />
                  ) : null}
                  <span className="font-chillax text-xs font-extrabold uppercase truncate">
                    {action.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
