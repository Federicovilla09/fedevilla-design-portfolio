import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  label: string;
  title: string;
  intro: string;
  children?: React.ReactNode; // lo que va debajo (datos, filtros…)
};

export default function PageHeader({ label, title, intro, children }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <p className="t-label t-secundario">{label}</p>
        <h1>{title}</h1>
        <p className={`t-body-l t-secundario ${styles.intro}`}>{intro}</p>
        {children}
      </div>
    </header>
  );
}
