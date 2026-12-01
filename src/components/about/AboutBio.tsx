import SectionHeader from "@/components/ui/SectionHeader";
import { about } from "@/content/about";
import styles from "./AboutBio.module.css";

export default function AboutBio() {
  const { bio } = about;

  return (
    <section className={styles.section}>
      <div className={styles.columns}>
        <SectionHeader label={bio.label} title={bio.title} />
        <div className={styles.text}>
          {bio.paragraphs.map((paragraph) => (
            <p key={paragraph} className="t-body t-secundario">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
