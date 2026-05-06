import { stats } from "@/data/stats";
import Reveal from "@/components/ui/Reveal";
import styles from "@/css/home/stats-section.module.css";

export default function StatsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.06}>
            <article className={styles.card}>
              <strong className={styles.value}>{stat.value}</strong>
              <span className={styles.label}>{stat.label}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}