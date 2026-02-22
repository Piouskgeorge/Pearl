import React from 'react';
import HeroSection from '../components/HeroSection';
import PixelCarouselSection from '../components/PixelCarouselSection';
import LegacyHeroSection from '../components/LegacyHeroSection';
import PortfolioGrid from '../components/PortfolioGrid';
import ServicesSection from '../components/ServicesSection';
import StorySection from '../components/StorySection';
import WorkflowSection from '../components/WorkflowSection';
import ClientsSection from '../components/ClientsSection';
import FooterSection from '../components/FooterSection';

const HomePage = ({ setCurrentPage }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', backgroundColor: '#FFFFFF' }}>
            <HeroSection setCurrentPage={setCurrentPage} />
            <PixelCarouselSection setCurrentPage={setCurrentPage} />
            <ClientsSection />
            <StorySection setCurrentPage={setCurrentPage} />
            <ServicesSection setCurrentPage={setCurrentPage} />
            <WorkflowSection />
            <LegacyHeroSection />
            <PortfolioGrid />
        </div>
    );
};

export default HomePage;
