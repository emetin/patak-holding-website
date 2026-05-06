import Link from "next/link";
import { navigationItems } from "@/data/navigation";
import styles from "@/css/layout/header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo} aria-label="Patak Holding Home">
        Patak Holding
      </Link>

      <nav className={styles.nav} aria-label="Main navigation">
        {navigationItems.map((item) => (
          <Link key={item.href} href={item.href} className={styles.navLink}>
            {item.label}
          </Link>
        ))}
      </nav>

      <Link href="/contact" className={styles.cta}>
        Contact
      </Link>
    </header>
  );
}