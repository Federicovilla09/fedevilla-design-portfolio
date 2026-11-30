import Footer from "@/components/layout/Footer";

// Layout de las páginas internas: todas terminan con el Footer.
// La Home (src/app/page.tsx) queda afuera de este grupo, así sigue siendo una sola pantalla.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
