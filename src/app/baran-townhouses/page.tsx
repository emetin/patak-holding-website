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
            <article className={styles.panel}>
              <p className={styles.eyebrow}>Call</p>
              <h2 className={styles.title}>Contact Us</h2>
              <Link href={`tel:${contactDetails.phone}`} className={styles.contactLink}>
                {contactDetails.phone}
              </Link>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className={styles.panel}>
              <p className={styles.eyebrow}>Visit</p>
              <h2 className={styles.title}>Our Corporate Office</h2>
              <Link
                href={contactDetails.addressUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.contactLink}
              >
                {contactDetails.address}
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      <section className={styles.sectionTight}>
        <div className={styles.contactGrid}>
          <Reveal>
            <article className={styles.darkPanel}>
              <p className={styles.eyebrow}>Message</p>
              <h2 className={styles.title}>Send a direct inquiry.</h2>
              <p className={styles.darkText}>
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