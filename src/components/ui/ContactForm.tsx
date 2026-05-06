import styles from "@/css/ui/contact-form.module.css";

export default function ContactForm() {
  return (
    <form className={styles.form}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span>Name</span>
          <input type="text" name="name" placeholder="Your name" />
        </label>

        <label className={styles.field}>
          <span>Phone</span>
          <input type="tel" name="phone" placeholder="Your phone number" />
        </label>
      </div>

      <label className={styles.field}>
        <span>Email</span>
        <input type="email" name="email" placeholder="Your email address" />
      </label>

      <label className={styles.field}>
        <span>Message</span>
        <textarea name="message" placeholder="How can we help you?" rows={6} />
      </label>

      <button type="submit" className={styles.button}>
        Send Message
      </button>
    </form>
  );
}