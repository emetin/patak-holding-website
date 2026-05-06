import { companyIntro } from "@/data/company";
import Reveal from "@/components/ui/Reveal";
import styles from "@/css/home/company-intro.module.css";

export default function CompanyIntro() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <Reveal>
          <p className={styles.label}>{companyIntro.label}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className={styles.title}>{companyIntro.title}</h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className={styles.description}>{companyIntro.description}</p>
        </Reveal>
      </div>
    </section>
  );
}