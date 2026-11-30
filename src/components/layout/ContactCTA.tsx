import Button from "@/components/ui/Button";
import styles from "./ContactCTA.module.css";

type ContactCTAProps = {
  title?: string;
  text?: string;
  cta?: string;
  layout?: "center" | "split"; // centrado (caso) o texto a la izquierda y botón a la derecha (Proyectos)
};

export default function ContactCTA({
  title = "¿Tenés algo parecido en tu negocio?",
  text = "Contame tu idea y vemos juntos el próximo paso.",
  cta = "Escribime y charlamos",
  layout = "center",
}: ContactCTAProps) {
  const isSplit = layout === "split";

  return (
    <section className={`${styles.section} ${styles[layout]}`} data-theme="dark">
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2 className={isSplit ? "t-h2" : styles.title}>{title}</h2>
          <p className={`${isSplit ? "t-body" : "t-body-l"} t-secundario`}>{text}</p>
        </div>
        <div className={styles.action}>
          <Button href="/contacto">{cta}</Button>
        </div>
      </div>
    </section>
  );
}
