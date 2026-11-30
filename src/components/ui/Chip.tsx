import styles from "./Chip.module.css";

type ChipProps = {
  children: React.ReactNode;
  active?: boolean;
  href?: string; // si tiene href, el chip es un link
  onClick?: () => void; // si tiene onClick, el chip es un botón (por ejemplo, un filtro)
};

export default function Chip({ children, active = false, href, onClick }: ChipProps) {
  const className = `${styles.chip} ${active ? styles.active : ""}`;

  if (href) {
    // Los links externos se abren en otra pestaña
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={`${className} ${styles.link}`}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  if (onClick) {
    // aria-pressed le dice al lector de pantalla si el filtro está prendido o apagado
    return (
      <button type="button" className={`${className} ${styles.link}`} aria-pressed={active} onClick={onClick}>
        {children}
      </button>
    );
  }

  return <span className={className}>{children}</span>;
}
