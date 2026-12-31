import Link from "next/link";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import AdminPageHeader from "@/features/admin/components/AdminPageHeader";
import DashboardOverview from "@/features/admin/components/DashboardOverview";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Dashboard Overview"
        description="Monitor portfolio metrics, visitor traffic, and recent inbox activity."
        action={
          <Link
            href="/admin-dashboard/projects/new"
            className="inline-flex items-center gap-2 border-2 border-border bg-primary px-4 py-2 text-xs font-chillax font-extrabold uppercase text-primary-foreground shadow-retro hover-retro-lift"
          >
            <PlusIcon className="size-4" weight="bold" />
            <span>New Project</span>
          </Link>
        }
      />

      <DashboardOverview />
    </div>
  );
}
