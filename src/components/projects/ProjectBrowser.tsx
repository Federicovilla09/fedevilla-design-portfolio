"use client";

import { useState } from "react";
import Folder from "@/components/project/Folder";
import Chip from "@/components/ui/Chip";
import { PROJECT_FILTERS, projects } from "@/content/projects";
import styles from "./ProjectBrowser.module.css";

export default function ProjectBrowser() {
  // Qué filtro está elegido. Arranca en "Todos".
  const [filter, setFilter] = useState("Todos");

  // Los proyectos que se ven: todos, o solo los que tienen esa etiqueta
  const visible = filter === "Todos" ? projects : projects.filter((project) => project.tags.includes(filter));

  return (
    <section className={styles.section} aria-label="Lista de proyectos">
      <div className={styles.inner}>
        <div className={styles.filters} role="group" aria-label="Filtrar proyectos">
          {PROJECT_FILTERS.map((name) => (
            <Chip key={name} active={filter === name} onClick={() => setFilter(name)}>
              {name}
            </Chip>
          ))}
        </div>

        <ul className={styles.grid}>
          {visible.map((project) => (
            <li key={project.slug}>
              <Folder project={project} />
            </li>
          ))}
          {/* "Tu proyecto" va siempre al final, con cualquier filtro */}
          <li>
            <Folder variant="cta" />
          </li>
        </ul>
      </div>
    </section>
  );
}
