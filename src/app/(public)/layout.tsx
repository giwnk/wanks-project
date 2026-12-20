import Footer from "@/components/Footer";
import PublicNavbar from "@/components/Navbar";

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
    </nav>
  );
}
