import Footer from "@/components/layout/Footer";

type SiteLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
