import Link from "next/link";
import { navigationItems } from "@/data/navigation";
import styles from "@/css/layout/footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <strong className={styles.brand}>Patak Holding</strong>
          <p className={styles.text}>
            Real estate, investment, and long-term value creation.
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
    </footer>
  );
}