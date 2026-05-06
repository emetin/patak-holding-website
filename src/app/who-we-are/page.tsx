import PageHero from "@/components/ui/PageHero";
import ContentGrid from "@/components/ui/ContentGrid";
import Reveal from "@/components/ui/Reveal";
import { companyBlocks, founderContent } from "@/data/site-pages";
import styles from "@/css/pages/standard-page.module.css";

export default function WhoWeArePage() {
  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="Who We Are"
        title="Building a Stronger Tomorrow"
        description="Patak Holding brings together entrepreneurial vision, textile heritage, real estate development, and long-term investment discipline under one modern corporate structure."
      />

      <section className={styles.section}>
        <div className={styles.twoColumn}>
          <Reveal>
            <article className={styles.darkPanel}>
              <p className={styles.eyebrow}>{founderContent.eyebrow}</p>
              <h2 className={styles.title}>{founderContent.name}</h2>
              <p className={styles.darkText}>{founderContent.description}</p>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className={styles.panel}>
              <p className={styles.eyebrow}>Awards and Achievements</p>
              <h2 className={styles.title}>Recognition built through impact.</h2>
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