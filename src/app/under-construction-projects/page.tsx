import PageHero from "@/components/ui/PageHero";
import ContentGrid from "@/components/ui/ContentGrid";
import { underConstructionProjects } from "@/data/site-pages";
import styles from "@/css/pages/standard-page.module.css";

export default function UnderConstructionProjectsPage() {
  const items = underConstructionProjects.map((project) => ({
    title: project.title,
    eyebrow: project.status,
    meta: project.location,
    description: project.description,
    highlights: project.highlights,
  }));

  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="Under Construction"
        title="Projects shaped for future value."
        description="Patak Holding’s under construction projects bring together sustainable planning, modern architecture, operational purpose, and refined living standards."
      />

      <section className={styles.section}>
        <ContentGrid items={items} variant="dark" />
      </section>
    </main>
  );
}