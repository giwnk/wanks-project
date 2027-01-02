"use client";

import {
  ArchiveBoxIcon,
  ArrowBendUpLeftIcon,
  EnvelopeOpenIcon,
  EnvelopeSimpleIcon,
  ProhibitIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDate } from "@/lib/formatDate";
import {
  MESSAGE_STATUS,
  MessageStatus,
} from "@/shared/constants/status.constant";
import { Message } from "@/shared/types";
import { getMessageStatusMeta } from "../constants/message-ui.constant";

interface MessageDetailDialogProps {
  message: Message | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChangeStatus: (id: string, status: MessageStatus) => void;
  onRequestDelete: (message: Message) => void;
  isUpdating?: boolean;
}

export default function MessageDetailDialog({
  message,
  open,
  onOpenChange,
  onChangeStatus,
  onRequestDelete,
  isUpdating = false,
}: MessageDetailDialogProps) {
  if (!message) return null;

  const statusMeta = getMessageStatusMeta(message.status);
  const isUnread = message.status === MESSAGE_STATUS.UNREAD;
  const isArchived = message.status === MESSAGE_STATUS.ARCHIVED;
  const isSpam = message.status === MESSAGE_STATUS.SPAM;

  const mailtoHref = `mailto:${encodeURIComponent(
    message.sender_email,
  )}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={statusMeta.badgeVariant}>{statusMeta.label}</Badge>
            <span className="font-serif text-sm font-extrabold text-muted-foreground">
              {formatDate(message.created_at, "long")}
            </span>
          </div>
          <DialogTitle className="mt-1">{message.subject}</DialogTitle>
          <DialogDescription>
            From{" "}
            <span className="font-bold text-foreground">
              {message.sender_name}
            </span>{" "}
            &lt;<span className="font-mono">{message.sender_email}</span>&gt;
          </DialogDescription>
        </DialogHeader>

        {/* Message Body */}
        <div className="max-h-72 overflow-y-auto border-2 border-border bg-background p-4 text-base font-medium leading-relaxed text-foreground whitespace-pre-wrap">
          {message.message_body?.trim() || "No message body provided."}
        </div>

        {/* Action Buttons */}
        <DialogFooter className="flex-wrap justify-between gap-2 sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={mailtoHref}
              className="inline-flex h-8 items-center gap-1.5 border-2 border-border bg-primary px-3 text-sm font-sans font-semibold text-primary-foreground shadow-retro hover-retro-lift"
            >
              <ArrowBendUpLeftIcon className="size-3.5" weight="bold" />
              <span>Reply</span>
            </a>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isUpdating}
              onClick={() =>
                onChangeStatus(
                  message.id,
                  isUnread ? MESSAGE_STATUS.READ : MESSAGE_STATUS.UNREAD,
                )
              }
              className="border-2 border-border bg-card text-sm font-serif font-bold hover-retro-lift shadow-retro"
            >
              {isUnread ? (
                <>
                  <EnvelopeOpenIcon className="size-3.5" weight="bold" />
                  <span>Mark Read</span>
                </>
              ) : (
                <>
                  <EnvelopeSimpleIcon className="size-3.5" weight="bold" />
                  <span>Mark Unread</span>
                </>
              )}
            </Button>

            {!isArchived ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isUpdating}
                onClick={() =>
                  onChangeStatus(message.id, MESSAGE_STATUS.ARCHIVED)
                }
                className="border-2 border-border bg-card text-sm font-serif font-bold hover-retro-lift shadow-retro"
              >
                <ArchiveBoxIcon className="size-3.5" weight="bold" />
                <span>Archive</span>
              </Button>
            ) : null}

            {!isSpam ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isUpdating}
                onClick={() => onChangeStatus(message.id, MESSAGE_STATUS.SPAM)}
                className="border-2 border-border bg-card text-sm font-serif font-bold hover-retro-lift shadow-retro"
              >
                <ProhibitIcon className="size-3.5" weight="bold" />
                <span>Spam</span>
              </Button>
            ) : null}
          </div>

          <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={isUpdating}
            onClick={() => onRequestDelete(message)}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 border-2 border-border text-sm font-serif font-bold hover-retro-lift shadow-retro"
          >
            <TrashIcon className="size-3.5" weight="bold" />
            <span>Delete</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
