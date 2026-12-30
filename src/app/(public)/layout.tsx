import Footer from "@/components/Footer";
import PublicNavbar from "@/components/Navbar";
import PageViewTracker from "@/features/admin/components/PageViewTracker";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <nav>
      <PublicNavbar />
      {children}
      <Footer />
      <PageViewTracker />
    </nav>
  );
}
