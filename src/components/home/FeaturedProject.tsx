import Image from "next/image";
import Link from "next/link";
import { featuredProject } from "@/data/company";
import Reveal from "@/components/ui/Reveal";
import styles from "@/css/home/featured-project.module.css";

export default function FeaturedProject() {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <Reveal>
          <div className={styles.visualArea}>
            <Image
              src="/images/home/baran.png"
              alt="Baran Townhouses"
              width={1200}
              height={900}
              className={styles.image}
            />
          </div>
        </Reveal>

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