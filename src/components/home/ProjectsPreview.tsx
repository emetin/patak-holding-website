import Link from "next/link";
import { projects } from "@/data/projects";
import Reveal from "@/components/ui/Reveal";
import styles from "@/css/home/projects-preview.module.css";

export default function ProjectsPreview() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <Reveal>
          <p className={styles.eyebrow}>Selected Projects</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className={styles.title}>Explore Our Projects</h2>
        </Reveal>
      </div>

      <div className={styles.grid}>
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.08}>
            <Link href={project.href} className={styles.card}>
              <span className={styles.status}>{project.status}</span>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.location}>{project.location}</p>
              <p className={styles.summary}>{project.summary}</p>
              <span className={styles.arrow}>View Project</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}