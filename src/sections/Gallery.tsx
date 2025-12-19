import React from 'react';
import styles from '../styles/Gallery.module.css';

const Gallery: React.FC = () => {
    const images = [
        '/images/gallery1.jpg',
        '/images/gallery2.jpg',
        '/images/gallery3.jpg',
        '/images/gallery4.jpg',
        '/images/gallery5.jpg',
    ];

    return (
        <section className={styles.gallery}>
            <h2 className={styles.title}>Gallery</h2>
            <div className={styles.imageGrid}>
                {images.map((image, index) => (
                    <div key={index} className={styles.imageWrapper}>
                        <img src={image} alt={`Gallery image ${index + 1}`} className={styles.image} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;