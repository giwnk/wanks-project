export interface DashboardStats{
  totalProjects: number,
  totalCertificates: number,
  totalExperiences: number,
  unreadMessages: number,
};

export interface RecentMessageItem {
  id: string,
  name: string,
  subject: string,
  email: string,
  is_read: boolean,
  created_at: string,
}