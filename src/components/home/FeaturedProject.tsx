import Link from "next/link";
import { featuredProject } from "@/data/company";
import Reveal from "@/components/ui/Reveal";
import styles from "@/css/home/featured-project.module.css";

export default function FeaturedProject() {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <div className={styles.visualArea}>
          <div className={styles.visualCard}>
            <span>Baran Townhouses</span>
          </div>
        </div>

        <div className={styles.content}>
          <Reveal>
            <p className={styles.eyebrow}>{featuredProject.eyebrow}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className={styles.title}>{featuredProject.title}</h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className={styles.description}>{featuredProject.description}</p>
          </Reveal>

          <Reveal delay={0.24}>
            <Link href={featuredProject.href} className={styles.link}>
              {featuredProject.linkLabel}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}