import { Message } from "./message.type";

export interface DashboardStats {
  totalProjects: number;
  totalCertificates: number;
  totalExperiences: number;
  unreadMessages: number;
}

export interface ProjectCategoryStat {
  name: string;
  value: number;
}

export interface DashboardStats {
  totalProjects: number;
  totalCertificates: number;
  totalExperiences: number;
  unreadMessages: number;
  projectsByCategory: ProjectCategoryStat[];
}

export type TrafficRangeDays = 7 | 30 | 90;

export interface TrafficDataPoint {
  date: string; // format "YYYY-MM-DD"
  label: string; // format ringkas untuk sumbu X, mis. "30 Dec"
  views: number;
}

export interface TopPageStat {
  path: string;
  views: number;
}

export interface TrafficAnalytics {
  totalViews: number;
  daily: TrafficDataPoint[];
  topPages: TopPageStat[];
}

export type RecentMessageItem = Pick<
  Message,
  "id" | "sender_name" | "sender_email" | "subject" | "status" | "created_at"
>;
