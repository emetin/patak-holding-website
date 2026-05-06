import Reveal from "@/components/ui/Reveal";
import styles from "@/css/ui/section-header.module.css";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className={styles.header}>
      <Reveal>
        <p className={styles.eyebrow}>{eyebrow}</p>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className={styles.title}>{title}</h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.16}>
          <p className={styles.description}>{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}