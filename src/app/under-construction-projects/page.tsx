import PageHero from "@/components/ui/PageHero";
import ProjectShowcase from "@/components/ui/ProjectShowcase";
import { underConstructionProjects } from "@/data/site-pages";
import styles from "@/css/pages/standard-page.module.css";

export default function UnderConstructionProjectsPage() {
  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="Under Construction"
        title="Developments shaped for future value."
        description="Patak Holding’s under construction projects bring together sustainable planning, modern architecture, operational purpose, and refined living standards."
      />

      <section className={styles.sectionTight}>
        <ProjectShowcase items={underConstructionProjects} dark />
      </section>
    </main>
  );
}