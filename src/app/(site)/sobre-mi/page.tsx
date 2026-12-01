import type { Metadata } from "next";
import AboutBio from "@/components/about/AboutBio";
import AboutHero from "@/components/about/AboutHero";

export const metadata: Metadata = {
  title: "Sobre mí · fedevilla.design",
  description:
    "Diseñador UX/UI que también desarrolla. Diseño productos digitales y los llevo a código.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutBio />
    </main>
  );
}
