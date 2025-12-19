import React from 'react';
import styles from '../styles/Home.module.css';

const Hero: React.FC = () => {
    return (
        <div className={styles.hero}>
            <h1 className={styles.title}>Welcome to Our App</h1>
            <p className={styles.description}>
                Experience the best features and seamless performance.
            </p>
            <div className={styles.cta}>
                <button className={styles.button}>Get Started</button>
            </div>
        </div>
    );
};

export default Hero;