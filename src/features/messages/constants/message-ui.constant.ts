import {
  MESSAGE_STATUS,
  MessageStatus,
} from "@/shared/constants/status.constant";
import { MessageFilterStatus } from "@/shared/types";

export const MESSAGE_FILTER_TABS: {
  value: MessageFilterStatus;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: MESSAGE_STATUS.UNREAD, label: "Unread" },
  { value: MESSAGE_STATUS.READ, label: "Read" },
  { value: MESSAGE_STATUS.ARCHIVED, label: "Archived" },
  { value: MESSAGE_STATUS.SPAM, label: "Spam" },
];

export type MessageBadgeVariant =
  | "accent"
  | "secondary"
  | "outline"
  | "destructive";

export const MESSAGE_STATUS_META: Record<
  MessageStatus,
  { label: string; badgeVariant: MessageBadgeVariant }
> = {
  [MESSAGE_STATUS.UNREAD]: {
    label: "Unread",
    badgeVariant: "accent",
  },
  [MESSAGE_STATUS.READ]: {
    label: "Read",
    badgeVariant: "secondary",
  },
  [MESSAGE_STATUS.ARCHIVED]: {
    label: "Archived",
    badgeVariant: "outline",
  },
  [MESSAGE_STATUS.SPAM]: {
    label: "Spam",
    badgeVariant: "destructive",
  },
};

export function getMessageStatusMeta(status: string) {
  return (
    MESSAGE_STATUS_META[status as MessageStatus] ?? {
      label: status,
      badgeVariant: "outline" as MessageBadgeVariant,
    }
  );
}
