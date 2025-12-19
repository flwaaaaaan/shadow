import React from 'react';
import styles from '../styles/Home.module.css';

interface Feature {
  title: string;
  description: string;
  icon: string;
}

const features: Feature[] = [
  {
    title: 'Seamless Integration',
    description: 'Easily connect with your favorite apps and services.',
    icon: '/icons/integration.svg',
  },
  {
    title: 'User-Friendly Interface',
    description: 'Experience a clean and intuitive design that enhances productivity.',
    icon: '/icons/interface.svg',
  },
  {
    title: 'Robust Security',
    description: 'Your data is protected with industry-leading security measures.',
    icon: '/icons/security.svg',
  },
];

const FeatureSection: React.FC = () => {
  return (
    <section className={styles.featureSection}>
      <h2>Features</h2>
      <div className={styles.featuresGrid}>
        {features.map((feature, index) => (
          <div key={index} className={styles.featureCard}>
            <img src={feature.icon} alt={feature.title} className={styles.featureIcon} />
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;