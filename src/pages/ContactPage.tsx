import React from 'react';
import styles from './ContactPage.module.css';

export const ContactPage: React.FC = () => {
  return (
    <div className={styles.contactPage}>
      <div className={styles.container}>
        <article>
          <header className={styles.header}>
            <h1 className={styles.title}>Contact Us</h1>
            <p className={styles.subtitle}>
              We'd love to hear from you
            </p>
          </header>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Get in Touch</h2>
            <p className={styles.text}>
              Have questions, suggestions, or feedback about the Curated Digital Library?
              We're here to help and always looking to improve your learning experience.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Contact Information</h2>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <span className={styles.icon} aria-hidden="true">📧</span>
                <div>
                  <h3 className={styles.contactLabel}>Email</h3>
                  <a href="mailto:info@curatedlibrary.com" className={styles.contactLink}>
                    info@curatedlibrary.com
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <span className={styles.icon} aria-hidden="true">💬</span>
                <div>
                  <h3 className={styles.contactLabel}>Support</h3>
                  <a href="mailto:support@curatedlibrary.com" className={styles.contactLink}>
                    support@curatedlibrary.com
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <span className={styles.icon} aria-hidden="true">🌐</span>
                <div>
                  <h3 className={styles.contactLabel}>Social Media</h3>
                  <p className={styles.text}>Follow us for updates and new resources</p>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Feedback</h2>
            <p className={styles.text}>
              Your feedback helps us improve. Whether you've found a broken link, have a
              suggestion for new content, or want to share your experience, we appreciate
              hearing from you.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
};
