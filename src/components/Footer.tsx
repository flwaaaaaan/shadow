import React from 'react';
import styles from '../styles/Home.module.css';

const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContent}>
                <p>&copy; {new Date().getFullYear()} My Apple-like App. All rights reserved.</p>
                <nav className={styles.footerNav}>
                    <ul>
                        <li><a href="/privacy">Privacy Policy</a></li>
                        <li><a href="/terms">Terms of Service</a></li>
                        <li><a href="/support">Support</a></li>
                    </ul>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;