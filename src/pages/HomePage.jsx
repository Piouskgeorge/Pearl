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
import TeamMasonrySection from '../components/TeamMasonrySection';
import ManifestoSection from '../components/ManifestoSection';

const HomePage = ({ setCurrentPage }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', backgroundColor: '#FFFFFF' }}>
            <HeroSection setCurrentPage={setCurrentPage} />
            <PixelCarouselSection setCurrentPage={setCurrentPage} />
            <ClientsSection />
            <StorySection setCurrentPage={setCurrentPage} />
            <ManifestoSection />
            <ServicesSection setCurrentPage={setCurrentPage} />
            <WorkflowSection />
            <TeamMasonrySection />
            <LegacyHeroSection />
            <PortfolioGrid />
        </div>
    );
};

export default HomePage;
