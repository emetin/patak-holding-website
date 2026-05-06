import Reveal from "@/components/ui/Reveal";
import styles from "@/css/ui/content-grid.module.css";

type ContentGridItem = {
  title: string;
  eyebrow?: string;
  description: string;
  meta?: string;
  highlights?: string[];
};

type ContentGridProps = {
  items: ContentGridItem[];
  variant?: "light" | "dark";
};

export default function ContentGrid({ items, variant = "light" }: ContentGridProps) {
  return (
    <div className={styles.grid}>
      {items.map((item, index) => (
        <Reveal key={item.title} delay={index * 0.06}>
          <article
            className={`${styles.card} ${
              variant === "dark" ? styles.cardDark : ""
            }`}
          >
            {item.eyebrow ? <p className={styles.eyebrow}>{item.eyebrow}</p> : null}
            {item.meta ? <p className={styles.meta}>{item.meta}</p> : null}

            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>

            {item.highlights ? (
              <ul className={styles.highlights}>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
          </article>
        </Reveal>
      ))}
    </div>
  );
}