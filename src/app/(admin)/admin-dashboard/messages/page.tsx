import AdminPageHeader from "@/features/admin/components/AdminPageHeader";
import MessageListAdmin from "@/features/messages/components/MessageListAdmin";

export default function AdminMessagesPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Messages"
        description="Read, filter, and manage inquiries sent through your contact form."
      />

      <MessageListAdmin />
    </div>
  );
}
