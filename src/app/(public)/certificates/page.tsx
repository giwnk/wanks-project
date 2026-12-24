import type { Metadata } from "next";
import { CertificatesPageClient } from "@/features/certificates/components/CertificatesPageClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Certificates",
  description:
    "A collection of professional certifications, licenses, and technical credentials I have earned.",
});

export default function CertificatesPage() {
  return <CertificatesPageClient />;
}
