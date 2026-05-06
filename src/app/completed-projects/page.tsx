import PageHero from "@/components/ui/PageHero";
import ProjectShowcase from "@/components/ui/ProjectShowcase";
import { completedProjects } from "@/data/site-pages";
import styles from "@/css/pages/standard-page.module.css";

export default function CompletedProjectsPage() {
  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="Completed Projects"
        title="Operational spaces built for scale and long-term business value."
        description="From strategic warehouse locations to modern office environments, Patak Holding’s completed projects reflect quality, practical planning, and long-term corporate value."
      />

      <section className={styles.sectionTight}>
        <ProjectShowcase items={completedProjects} />
      </section>
    </main>
  );
}