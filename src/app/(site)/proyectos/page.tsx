import type { Metadata } from "next";
import ContactCTA from "@/components/layout/ContactCTA";
import PageHeader from "@/components/layout/PageHeader";
import ProjectBrowser from "@/components/projects/ProjectBrowser";
import ProjectStats from "@/components/projects/ProjectStats";

export const metadata: Metadata = {
  title: "Proyectos · fedevilla.design",
  description:
    "Productos diseñados y desarrollados de punta a punta: de la investigación al código en producción.",
};

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader
        label="Proyectos"
        title="Todo el trabajo"
        intro="Productos diseñados y desarrollados de punta a punta: de la investigación al código en producción."
      >
        <ProjectStats />
      </PageHeader>
      <ProjectBrowser />
      <ContactCTA
        layout="split"
        title="¿Tu proyecto puede ser el próximo?"
        text="Contame la idea y vemos cómo llevarla a producto."
        cta="Escribime"
      />
    </main>
  );
}
