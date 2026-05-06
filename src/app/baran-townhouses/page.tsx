import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { baranTownhouses } from "@/data/site-pages";
import styles from "@/css/pages/standard-page.module.css";

export default function BaranTownhousesPage() {
  return (
    <main className={styles.page}>
      <PageHero
        eyebrow={baranTownhouses.eyebrow}
        title={baranTownhouses.title}
        description={baranTownhouses.subtitle}
      />

      <section className={styles.sectionTight}>
        <div className={styles.projectHeroMedia}>
          <Image
            src={baranTownhouses.heroImage}
            alt="Baran Townhouses"
            width={1600}
            height={900}
            className={styles.projectHeroImage}
            priority
          />
        </div>
      </section>

      <section className={styles.sectionTight}>
        <div className={styles.factsGrid}>
          {baranTownhouses.facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 0.06}>
              <article className={styles.fact}>
                <strong className={styles.factValue}>{fact.value}</strong>
                <span className={styles.factLabel}>{fact.label}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.twoColumn}>
          <Reveal>
            <article className={styles.darkPanel}>
              <p className={styles.eyebrow}>Project Overview</p>
              <h2 className={styles.title}>
                Limited, refined, and designed for lease.
              </h2>
              <p className={styles.darkText}>{baranTownhouses.description}</p>
              <p className={styles.darkText}>{baranTownhouses.leasing}</p>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className={styles.panel}>
              <p className={styles.eyebrow}>Residence Features</p>
              <h2 className={styles.title}>Elevated everyday living.</h2>
              <ul className={styles.list}>
                {baranTownhouses.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link href="/contactus" className={styles.contactLink}>
                Contact Us for Exclusive Leasing Information
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      <section className={styles.sectionTight}>
        <div className={styles.galleryGrid}>
          {baranTownhouses.gallery.map((image, index) => (
            <Reveal key={image} delay={index * 0.04}>
              <div className={styles.galleryItem}>
                <Image
                  src={image}
                  alt={`Baran Townhouses gallery image ${index + 1}`}
                  width={900}
                  height={650}
                  className={styles.galleryImage}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}