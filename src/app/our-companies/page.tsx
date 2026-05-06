import PageHero from "@/components/ui/PageHero";
import ContentGrid from "@/components/ui/ContentGrid";
import { companyBlocks } from "@/data/site-pages";
import styles from "@/css/pages/standard-page.module.css";

export default function OurCompaniesPage() {
  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="Our Companies"
        title="A connected group with international reach."
        description="Patak Holding’s companies operate across premium hospitality textiles, vertical manufacturing, international trade, and real estate development."
      />

      <section className={styles.section}>
        <ContentGrid items={companyBlocks} />
      </section>
    </main>
  );
}