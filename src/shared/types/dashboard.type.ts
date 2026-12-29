import { Message } from "./message.type";

export interface DashboardStats {
  totalProjects: number;
  totalCertificates: number;
  totalExperiences: number;
  unreadMessages: number;
}

export type RecentMessageItem = Pick<
  Message,
  "id" | "sender_name" | "sender_email" | "subject" | "status" | "created_at"
>;