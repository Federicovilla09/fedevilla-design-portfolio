import { projects } from "@/content/projects";
import styles from "./ProjectStats.module.css";

export default function ProjectStats() {
  // Se calculan a partir de los datos: si sumás un proyecto, los números se actualizan solos
  const stats = [
    { value: projects.length, label: "proyectos" },
    { value: projects.filter((p) => p.status === "En producción").length, label: "en producción" },
    { value: projects.filter((p) => p.status === "En curso").length, label: "en curso" },
  ];

  return (
    <ul className={styles.stats}>
      {stats.map((stat) => (
        <li key={stat.label} className={styles.stat}>
          <span className="t-h4">{stat.value}</span>
          <span className="t-small t-secundario">{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}
