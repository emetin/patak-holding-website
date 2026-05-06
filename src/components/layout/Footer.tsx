import Link from "next/link";
import BrandLogo from "@/components/layout/BrandLogo";
import { navigationItems } from "@/data/navigation";
import styles from "@/css/layout/footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandArea}>
          <BrandLogo variant="white" />
          <p className={styles.text}>
            Real estate, investment, development, and long-term value creation.
          </p>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className={styles.bottom}>
        <span>© 2026 Patak Holding. All Rights Reserved.</span>
      </div>
    </footer>
  );
}