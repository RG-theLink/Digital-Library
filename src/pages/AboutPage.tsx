import React from 'react';
import styles from './AboutPage.module.css';

export const AboutPage: React.FC = () => {
  return (
    <div className={styles.aboutPage}>
      <div className={styles.container}>
        <article>
          <header className={styles.header}>
            <h1 className={styles.title}>About Curated Digital Library</h1>
            <p className={styles.subtitle}>
              Your gateway to premium educational resources
            </p>
          </header>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Mission</h2>
            <p className={styles.text}>
              The Curated Digital Library is dedicated to providing learners with an elegant,
              intuitive interface to discover and access high-quality educational materials
              across multiple disciplines. We believe that learning should be accessible,
              engaging, and beautifully presented.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>What We Offer</h2>
            <p className={styles.text}>
              Our platform features a carefully curated collection of learning resources including:
            </p>
            <ul className={styles.list}>
              <li>Educational videos from trusted sources</li>
              <li>Comprehensive PDF documents and research papers</li>
              <li>Insightful articles on diverse topics</li>
              <li>Audio content and podcasts for learning on the go</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Approach</h2>
            <p className={styles.text}>
              We emphasize sophisticated aesthetics, effortless navigation, and a premium
              learning experience. Every resource is organized through a hierarchical category
              structure, making it easy to find exactly what you're looking for with minimal
              clicks.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
};
