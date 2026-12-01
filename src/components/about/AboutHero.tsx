import Chip from "@/components/ui/Chip";
import { about } from "@/content/about";
import Portrait from "./Portrait";
import styles from "./AboutHero.module.css";

export default function AboutHero() {
  const { hero } = about;

  return (
    <section className={styles.hero}>
      <div className={styles.columns}>
        <div className={styles.text}>
          <p className="t-label t-secundario">{hero.label}</p>
          <h1>{hero.title}</h1>
          <p className="t-body-l t-secundario">{hero.intro}</p>
          <ul className={styles.chips}>
            {hero.chips.map((chip) => (
              <li key={chip}>
                <Chip>{chip}</Chip>
              </li>
            ))}
          </ul>
        </div>

        <Portrait src={hero.portrait} alt="Retrato de Fede" />
      </div>
    </section>
  );
}
