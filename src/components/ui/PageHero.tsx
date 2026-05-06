import Reveal from "@/components/ui/Reveal";
import styles from "@/css/ui/page-hero.module.css";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <Reveal>
          <p className={styles.eyebrow}>{eyebrow}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className={styles.title}>{title}</h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className={styles.description}>{description}</p>
        </Reveal>
      </div>
    </section>
  );
}