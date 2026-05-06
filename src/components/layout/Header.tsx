import Link from "next/link";
import BrandLogo from "@/components/layout/BrandLogo";
import { navigationItems } from "@/data/navigation";
import styles from "@/css/layout/header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <BrandLogo variant="green" />

      <nav className={styles.nav} aria-label="Main navigation">
        {navigationItems.map((item) => (
          <Link key={item.href} href={item.href} className={styles.navLink}>
            {item.label}
          </Link>
        ))}
      </nav>

      <Link href="/contactus" className={styles.cta}>
        Contact
      </Link>
    </header>
  );
}