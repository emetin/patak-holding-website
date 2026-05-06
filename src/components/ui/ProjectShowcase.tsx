import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import styles from "@/css/ui/project-showcase.module.css";

type ProjectShowcaseItem = {
  title: string;
  location?: string;
  status?: string;
  category: string;
  description: string;
  image: string;
  href?: string;
  highlights: string[];
};

type ProjectShowcaseProps = {
  items: ProjectShowcaseItem[];
  dark?: boolean;
};

export default function ProjectShowcase({
  items,
  dark = false,
}: ProjectShowcaseProps) {
  return (
    <div className={styles.grid}>
      {items.map((item, index) => (
        <Reveal key={item.title} delay={index * 0.06}>
          <article className={`${styles.card} ${dark ? styles.dark : ""}`}>
            <div className={styles.imageWrap}>
              <Image
                src={item.image}
                alt={item.title}
                width={900}
                height={650}
                className={styles.image}
              />
            </div>

            <div className={styles.body}>
              <div className={styles.metaRow}>
                {item.status ? <span>{item.status}</span> : null}
                {item.location ? <span>{item.location}</span> : null}
              </div>

              <p className={styles.category}>{item.category}</p>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>

              <ul className={styles.highlights}>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              {item.href ? (
                <Link href={item.href} className={styles.link}>
                  View Project Details
                </Link>
              ) : null}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}