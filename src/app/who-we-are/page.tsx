import PageHero from "@/components/ui/PageHero";
import ContentGrid from "@/components/ui/ContentGrid";
import ImagePanel from "@/components/ui/ImagePanel";
import Reveal from "@/components/ui/Reveal";
import { companyBlocks, founderContent } from "@/data/site-pages";
import styles from "@/css/pages/standard-page.module.css";

export default function WhoWeArePage() {
  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="Who We Are"
        title="A holding structure built on experience, discipline, and long-term value."
        description="Patak Holding brings together entrepreneurial vision, textile heritage, real estate development, and international investment discipline under one modern corporate structure."
      />

      <ImagePanel
        eyebrow={founderContent.eyebrow}
        title={founderContent.name}
        description={founderContent.description}
        image={founderContent.image}
        imageAlt="Ramazan Patak Founder and CEO"
        dark
      />

      <section className={styles.sectionTight}>
        <div className={styles.twoColumn}>
          <Reveal>
            <article className={styles.panel}>
              <p className={styles.eyebrow}>Corporate Foundation</p>
              <h2 className={styles.title}>Built from industry experience.</h2>
              <p className={styles.text}>
                Patak Holding represents a long-term business vision shaped by
                textile production, hospitality supply, international trade, and
                real estate development.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className={styles.darkPanel}>
              <p className={styles.eyebrow}>Awards and Achievements</p>
              <h2 className={styles.title}>Recognition through impact.</h2>
              <ul className={styles.list}>
                {founderContent.awards.map((award) => (
                  <li key={award}>{award}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <section className={styles.sectionTight}>
        <ContentGrid items={companyBlocks} />
      </section>
    </main>
  );
}