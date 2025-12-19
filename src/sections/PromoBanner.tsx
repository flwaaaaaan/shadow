import React from 'react';
import styles from '../styles/Home.module.css';

const PromoBanner: React.FC = () => {
    return (
        <div className={styles.promoBanner}>
            <h1 className={styles.promoTitle}>Discover the Future of Apps</h1>
            <p className={styles.promoDescription}>
                Experience seamless integration and unparalleled performance with our latest app.
            </p>
            <button className={styles.promoButton}>Learn More</button>
        </div>
    );
};

export default PromoBanner;