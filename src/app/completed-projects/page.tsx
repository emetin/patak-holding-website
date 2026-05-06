import PageHero from "@/components/ui/PageHero";
import ContentGrid from "@/components/ui/ContentGrid";
import { completedProjects } from "@/data/site-pages";
import styles from "@/css/pages/standard-page.module.css";

export default function CompletedProjectsPage() {
  const items = completedProjects.map((project) => ({
    title: project.title,
    eyebrow: project.status,
    meta: project.location,
    description: project.description,
    highlights: project.highlights,
  }));

  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="Completed Projects"
        title="Operational spaces built for scale."
        description="From strategic warehouse locations to modern office environments, Patak Holding’s completed projects reflect quality, practical planning, and long-term business value."
      />

      <section className={styles.section}>
        <ContentGrid items={items} />
      </section>
    </main>
  );
}