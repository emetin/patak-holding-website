import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import styles from "@/css/ui/image-panel.module.css";

type ImagePanelProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href?: string;
  linkLabel?: string;
  reverse?: boolean;
  dark?: boolean;
};

export default function ImagePanel({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  href,
  linkLabel,
  reverse = false,
  dark = false,
}: ImagePanelProps) {
  return (
    <section className={styles.section}>
      <div
        className={`${styles.panel} ${reverse ? styles.reverse : ""} ${
          dark ? styles.dark : ""
        }`}
      >
        <Reveal>
          <div className={styles.media}>
            <Image
              src={image}
              alt={imageAlt}
              width={1200}
              height={850}
              className={styles.image}
              priority={false}
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.description}>{description}</p>

            {href && linkLabel ? (
              <Link href={href} className={styles.link}>
                {linkLabel}
              </Link>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}