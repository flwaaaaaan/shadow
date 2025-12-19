import React from 'react';
import styles from '../styles/Home.module.css';

const ProductShowcase: React.FC = () => {
    return (
        <section className={styles.productShowcase}>
            <div className={styles.productImage}>
                <img src="/path/to/your/image.jpg" alt="Product Showcase" />
            </div>
            <div className={styles.productDetails}>
                <h2 className={styles.productTitle}>Introducing Our New App</h2>
                <p className={styles.productDescription}>
                    Experience the best features designed to enhance your productivity and creativity. 
                    Our app offers seamless integration, intuitive design, and powerful tools to help you achieve more.
                </p>
                <div className={styles.featuresList}>
                    <h3>Key Features:</h3>
                    <ul>
                        <li>Feature 1: Description of feature 1</li>
                        <li>Feature 2: Description of feature 2</li>
                        <li>Feature 3: Description of feature 3</li>
                    </ul>
                </div>
                <button className={styles.ctaButton}>Download Now</button>
            </div>
        </section>
    );
};

export default ProductShowcase;