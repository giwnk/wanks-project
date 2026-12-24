import React, { use } from "react";
import Link from "next/link";
import { CertificateDetailView } from "@/features/certificates/components/CertificateDetailView";
import { ArrowLeftIcon, WarningIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { getCertificateById } from "@/features/certificates/services/certificates.service";
import { buildMetadata } from "@/lib/seo";

interface CertificateDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: CertificateDetailPageProps) {
  const { id } = await params;
  const res = await getCertificateById(id);

  if (!res.success || !res.data) {
    return buildMetadata({
      title: "Project Not Found",
      description: "The requested project could not be found.",
    });
  }

  return buildMetadata({
    title: res.data.title,
  });
}

export default async function CertificateDetailPage({
  params,
}: CertificateDetailPageProps) {
  const { id } = await params;
  const res = await getCertificateById(id);

  if (!res.success || !res.data) {
    return (
      <main className="my-6 sm:my-8 mx-4 sm:mx-10 lg:mx-20 max-w-5xl lg:mx-auto">
        <div className="max-w-2xl mx-auto my-12 bg-card border-2 border-border p-8 shadow-retro text-center flex flex-col items-center gap-4">
          <div className="p-3 bg-destructive/20 border-2 border-border text-destructive shadow-retro">
            <WarningIcon size={40} weight="fill" />
          </div>
          <h2 className="font-sans text-2xl font-bold">
            Certificate Not Found
          </h2>
          <p className="font-serif text-sm text-muted-foreground">
            Sorry, certificate that is you search is not found or ID is invalid.
          </p>
          <Link href="/certificates">
            <Button className="gap-2 border-2 border-border bg-primary text-primary-foreground shadow-retro font-sans text-xs font-bold uppercase mt-2">
              <ArrowLeftIcon size={16} weight="bold" />
              <span>Kembali ke Daftar Sertifikat</span>
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="my-6 sm:my-8 mx-4 sm:mx-10 lg:mx-20 max-w-5xl lg:mx-auto">
      <CertificateDetailView certificate={res.data} />
    </main>
  );
}
