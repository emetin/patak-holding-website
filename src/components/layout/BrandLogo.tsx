import Image from "next/image";
import Link from "next/link";
import styles from "@/css/layout/brand-logo.module.css";

type BrandLogoProps = {
  variant?: "green" | "white";
};

export default function BrandLogo({ variant = "green" }: BrandLogoProps) {
  const logoSrc =
    variant === "white"
      ? "/images/logo/beyazlogo.png"
      : "/images/logo/patakholding1.png";

  return (
    <Link href="/" className={styles.logo} aria-label="Patak Holding Home">
      <Image
        src={logoSrc}
        alt="Patak Holding"
        width={190}
        height={64}
        className={styles.logoImage}
        priority
      />
    </Link>
  );
}