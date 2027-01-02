"use client";

import { useState } from "react";
import {
  EnvelopeOpenIcon,
  EnvelopeSimpleIcon,
  MagnifyingGlassIcon,
  TrashIcon,
  XIcon,
} from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import AdminStateBox from "@/features/admin/components/AdminStateBox";
import ConfirmDeleteDialog from "@/features/admin/components/ConfirmDeleteDialog";
import { formatDate } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import {
  MESSAGE_STATUS,
  MessageStatus,
} from "@/shared/constants/status.constant";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Message, MessageFilterStatus } from "@/shared/types";
import {
  getMessageStatusMeta,
  MESSAGE_FILTER_TABS,
} from "../constants/message-ui.constant";
import { useDeleteMessage } from "../hooks/useDeleteMessage";
import { useGetAdminMessages } from "../hooks/useGetAdminMessages";
import { useUpdateMessageStatus } from "../hooks/useUpdateMessageStatus";
import MessageDetailDialog from "./MessageDetailDialog";

export default function MessageListAdmin() {
  const [statusFilter, setStatusFilter] = useState<MessageFilterStatus>("all");
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 300);

  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [messageToDelete, setMessageToDelete] = useState<Message | null>(null);

  const {
    data: messages = [],
    isLoading,
    isError,
    refetch,
  } = useGetAdminMessages({
    status: statusFilter,
    search: debouncedSearch,
  });

  const { mutate: updateStatus, isPending: isUpdatingStatus } =
    useUpdateMessageStatus();
  const { mutate: removeMessage, isPending: isDeleting } = useDeleteMessage();

  const handleOpenMessage = (msg: Message) => {
    if (msg.status === MESSAGE_STATUS.UNREAD) {
      setSelectedMessage({ ...msg, status: MESSAGE_STATUS.READ });
      updateStatus({
        id: msg.id,
        status: MESSAGE_STATUS.READ,
        silent: true,
      });
    } else {
      setSelectedMessage(msg);
    }
  };

  const handleChangeStatus = (id: string, status: MessageStatus) => {
    updateStatus(
      { id, status },
      {
        onSuccess: (res) => {
          if (res.success) {
            setSelectedMessage((prev) =>
              prev && prev.id === id ? { ...prev, status } : prev,
            );
          }
        },
      },
    );
  };

  const handleConfirmDelete = () => {
    if (!messageToDelete) return;
    const targetId = messageToDelete.id;

    removeMessage(targetId, {
      onSuccess: (res) => {
        if (res.success) {
          setMessageToDelete(null);
          setSelectedMessage((prev) =>
            prev && prev.id === targetId ? null : prev,
          );
        }
      },
    });
  };

  return (
    <div className="space-y-5">
      {/* Toolbar: Status Tabs + Search */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between border-2 border-border bg-card p-4 shadow-retro">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter messages by status"
        >
          {MESSAGE_FILTER_TABS.map((tab) => {
            const isActive = statusFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setStatusFilter(tab.value)}
                className={cn(
                  "border-2 border-border px-3 py-1.5 font-mono text-xs font-bold uppercase transition-all cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-retro -translate-x-0.5 -translate-y-0.5"
                    : "bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground hover:shadow-retro",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <MagnifyingGlassIcon
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            weight="bold"
          />
          <Input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search name, email, or subject..."
            className="pl-9 pr-9"
          />
          {searchInput ? (
            <button
              type="button"
              onClick={() => setSearchInput("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 p-0.5 text-muted-foreground hover:text-foreground"
            >
              <XIcon className="size-3.5" weight="bold" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Message List */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-24 w-full rounded-none border-2 border-border"
            />
          ))}
        </div>
      ) : isError ? (
        <AdminStateBox
          variant="error"
          title="Failed to load messages"
          description="Something went wrong while fetching inbox messages."
          onRetry={() => refetch()}
        />
      ) : messages.length === 0 ? (
        <AdminStateBox
          variant="empty"
          title="No messages found"
          description={
            debouncedSearch
              ? `No messages matched "${debouncedSearch}". Try a different keyword or filter.`
              : "Your inbox for this status filter is currently empty."
          }
          action={
            statusFilter !== "all" || searchInput ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setStatusFilter("all");
                  setSearchInput("");
                }}
                className="border-2 border-border bg-card font-chillax font-bold uppercase shadow-retro"
              >
                Reset Filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ul className="space-y-3">
          {messages.map((msg) => {
            const statusMeta = getMessageStatusMeta(msg.status);
            const isUnread = msg.status === MESSAGE_STATUS.UNREAD;

            return (
              <li
                key={msg.id}
                onClick={() => handleOpenMessage(msg)}
                className={cn(
                  "group hover:transition-all relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-2 border-border bg-card p-4 shadow-retro hover-retro-lift cursor-pointer transition-colors",
                  isUnread && "border-l-4 border-l-primary bg-accent/20",
                )}
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {isUnread ? (
                      <EnvelopeSimpleIcon
                        className="size-4 shrink-0 text-primary"
                        weight="fill"
                      />
                    ) : (
                      <EnvelopeOpenIcon
                        className="size-4 shrink-0 text-muted-foreground"
                        weight="bold"
                      />
                    )}
                    <span className="font-sans text-sm font-bold text-foreground truncate">
                      {msg.sender_name}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground truncate">
                      ({msg.sender_email})
                    </span>
                    <Badge
                      variant={statusMeta.badgeVariant}
                      className="h-5 px-2 text-[10px]"
                    >
                      {statusMeta.label}
                    </Badge>
                  </div>

                  <p className="text-base font-bold text-foreground truncate">
                    {msg.subject}
                  </p>

                  {msg.message_body ? (
                    <p className="text-sm font-semibold text-muted-foreground line-clamp-1">
                      {msg.message_body}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0">
                  <span className="font-serif text-xs font-extrabold text-muted-foreground">
                    {formatDate(msg.created_at, "medium")}
                  </span>

                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label={`Delete message from ${msg.sender_name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setMessageToDelete(msg);
                    }}
                    className="border-2 border-border bg-background text-destructive hover:bg-destructive hover:text-destructive-foreground shadow-retro"
                  >
                    <TrashIcon className="size-3.5" weight="bold" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Detail Dialog */}
      <MessageDetailDialog
        message={selectedMessage}
        open={Boolean(selectedMessage)}
        onOpenChange={(open) => {
          if (!open) setSelectedMessage(null);
        }}
        onChangeStatus={handleChangeStatus}
        onRequestDelete={(msg) => {
          setSelectedMessage(null);
          setMessageToDelete(msg);
        }}
        isUpdating={isUpdatingStatus}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={Boolean(messageToDelete)}
        onOpenChange={(open) => {
          if (!open) setMessageToDelete(null);
        }}
        title="Delete Message?"
        description={
          messageToDelete
            ? `Permanently delete message "${messageToDelete.subject}" from ${messageToDelete.sender_name}? This action cannot be undone.`
            : undefined
        }
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
