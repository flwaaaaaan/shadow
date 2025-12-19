import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeatureSection from '../components/FeatureSection';
import ProductShowcase from '../components/ProductShowcase';
import Footer from '../components/Footer';
import PromoBanner from '../sections/PromoBanner';
import Gallery from '../sections/Gallery';
import Specs from '../sections/Specs';

const HomePage: React.FC = () => {
    return (
        <div>
            <Header />
            <Hero />
            <PromoBanner />
            <FeatureSection />
            <Gallery />
            <Specs />
            <ProductShowcase />
            <Footer />
        </div>
    );
};

export default HomePage;