import Image from "next/image";
import styles from "./Portrait.module.css";

type PortraitProps = {
  src?: string; // PNG sin fondo; si no está, se muestra una silueta
  alt: string;
};

export default function Portrait({ src, alt }: PortraitProps) {
  return (
    <div className={styles.portrait}>
      {/* El halo terracota de fondo */}
      <span className={styles.halo} aria-hidden="true" />

      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 552px, 90vw"
          className={styles.photo}
          priority
        />
      ) : (
        // Silueta provisoria, mientras no está la foto
        <span className={styles.silhouette} aria-hidden="true">
          <span className={styles.head} />
          <span className={styles.body} />
        </span>
      )}
    </div>
  );
}
