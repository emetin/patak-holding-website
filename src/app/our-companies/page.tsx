import PageHero from "@/components/ui/PageHero";
import ImagePanel from "@/components/ui/ImagePanel";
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

      <div className={styles.stackedPanels}>
        {companyBlocks.map((company, index) => (
          <ImagePanel
            key={company.title}
            eyebrow={company.eyebrow ?? "Company"}
            title={company.title}
            description={company.description}
            image={company.image ?? "/images/home/main.png"}
            imageAlt={company.title}
            href={company.href}
            linkLabel={company.linkLabel}
            reverse={index % 2 === 1}
            dark={index === 2}
          />
        ))}
      </div>
    </main>
  );
}