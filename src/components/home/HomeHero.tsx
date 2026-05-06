import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import styles from "@/css/home/home-hero.module.css";

export default function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <Reveal>
            <p className={styles.kicker}>Safely Rising Buildings</p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className={styles.title}>
              Building strong foundations for lasting value.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className={styles.description}>
              Patak Holding is a diversified investment and development group
              operating across textiles, real estate, construction, and
              international trade with a focus on quality, safety, and long-term
              value creation.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className={styles.actions}>
              <Link href="/completed-projects" className={styles.primaryAction}>
                View Completed Projects
              </Link>
              <Link href="/who-we-are" className={styles.secondaryAction}>
                Who We Are
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className={styles.media}>
            <Image
              src="/images/home/main.png"
              alt="Patak Holding corporate project"
              width={1200}
              height={900}
              className={styles.image}
              priority
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}