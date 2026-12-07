import type { Metadata } from "next";
import Link from "next/link";
import styles from "../privacy/privacy.module.css";

export const metadata: Metadata = {
  title: "Contact Mac Worden",
  description: "Mac Worden's author email is macworden@fickledragon.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section id="contact" className={styles.privacy} data-screen-label="Contact">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Get in Touch</p>
        <h1 className={styles.title}>
          Contact <em>Mac Worden</em>
        </h1>

        <div className={styles.contact}>
          <p className={styles.contactLabel}>Author email</p>
          <p className={styles.contactBody}>
            Mac Worden&rsquo;s author email is{" "}
            <a href="mailto:macworden@fickledragon.com">macworden@fickledragon.com</a>.
          </p>
        </div>

        <div className={styles.section} style={{ marginTop: "2.75rem" }}>
          <p>
            Write to this address for reader mail, Goodreads and other author verification, and
            media or rights questions.
          </p>
        </div>

        <Link href="/" className={styles.back}>
          Back to the site
        </Link>
      </div>
    </section>
  );
}
