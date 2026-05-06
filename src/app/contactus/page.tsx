import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/ui/ContactForm";
import Reveal from "@/components/ui/Reveal";
import { contactDetails } from "@/data/site-pages";
import styles from "@/css/pages/standard-page.module.css";

export default function ContactUsPage() {
  return (
    <main className={styles.page}>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s discuss your next step."
        description="Reach Patak Holding for corporate inquiries, project information, leasing details, and partnership opportunities."
      />

      <section className={styles.sectionTight}>
        <div className={styles.contactGrid}>
          <Reveal>
            <article className={styles.darkPanel}>
              <p className={styles.eyebrow}>Corporate Office</p>
              <h2 className={styles.title}>Patak Holding Miami</h2>
              <p className={styles.darkText}>
                Contact our corporate office for project communication,
                investment-related inquiries, leasing details, and partnership
                opportunities.
              </p>

              <Link
                href={`tel:${contactDetails.phone}`}
                className={styles.contactLinkLight}
              >
                {contactDetails.phone}
              </Link>

              <Link
                href={contactDetails.addressUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.contactLinkLight}
              >
                {contactDetails.address}
              </Link>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <div className={styles.contactMedia}>
              <Image
                src={contactDetails.image}
                alt="Patak Holding corporate office"
                width={1200}
                height={850}
                className={styles.contactImage}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.sectionTight}>
        <div className={styles.contactGrid}>
          <Reveal>
            <article className={styles.panel}>
              <p className={styles.eyebrow}>Message</p>
              <h2 className={styles.title}>Send a direct inquiry.</h2>
              <p className={styles.text}>
                Use the form for project details, leasing information, corporate
                communication, or partnership requests.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}