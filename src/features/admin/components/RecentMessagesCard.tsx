"use client";

import Link from "next/link";
import { ArrowRightIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/formatDate";
import { useGetRecentMsg } from "../hooks/useGetRecentMsg";
import AdminStateBox from "./AdminStateBox";

export default function RecentMessagesCard() {
  const { data, isLoading, isError, refetch } = useGetRecentMsg();
  const messages = data ?? [];

  return (
    <section className="flex h-full flex-col border-2 border-border bg-card shadow-retro p-5 rounded-none space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-border pb-4">
        <div className="space-y-1">
          <h3 className="font-chillax text-lg font-extrabold uppercase tracking-wide text-foreground leading-none">
            Recent Unread Messages
          </h3>
          <p className="text-xs font-mono text-muted-foreground">
            {isLoading
              ? "Checking inbox..."
              : `Showing latest ${messages.length} unread ${messages.length === 1 ? "message" : "messages"}`}
          </p>
        </div>

        <Link
          href="/admin-dashboard/messages"
          className="inline-flex items-center gap-1.5 border-2 border-border bg-background px-3 py-1.5 text-sm font-chillax font-bold text-foreground shadow-retro hover-retro-lift hover:bg-accent hover:text-accent-foreground"
        >
          <span>View All</span>
          <ArrowRightIcon className="size-3.5" weight="bold" />
        </Link>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-16 w-full rounded-none border-2 border-border"
            />
          ))}
        </div>
      ) : isError ? (
        <AdminStateBox
          variant="error"
          title="Failed to load messages"
          description="Something went wrong while fetching recent unread messages."
          onRetry={() => refetch()}
        />
      ) : messages.length === 0 ? (
        <AdminStateBox
          variant="empty"
          title="All caught up!"
          description="No unread messages right now. New inquiries from your contact form will appear here."
        />
      ) : (
        <ul className="space-y-2.5">
          {messages.map((item) => (
            <li key={item.id}>
              <Link
                href="/admin-dashboard/messages"
                className="group block hover:transition-all border-2 border-border bg-background p-3.5 shadow-retro hover-retro-lift hover:bg-primary/25 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <EnvelopeSimpleIcon
                      className="size-4 shrink-0 text-primary"
                      weight="bold"
                    />
                    <span className="font-sans text-sm font-extrabold text-foreground truncate">
                      {item.sender_name}
                    </span>
                    <Badge variant="accent" className="h-5 px-2 text-[10px]">
                      Unread
                    </Badge>
                  </div>

                  <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                    {formatDate(item.created_at, "medium")}
                  </span>
                </div>

                <p className="mt-1.5 text-sm font-medium text-foreground truncate">
                  {item.subject}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-muted-foreground truncate">
                  {item.sender_email}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
