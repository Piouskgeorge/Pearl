import React from 'react';
import HeroSection from '../components/HeroSection';
import PixelCarouselSection from '../components/PixelCarouselSection';
import ServicesSection from '../components/ServicesSection';
import StorySection from '../components/StorySection';
import WorkflowSection from '../components/WorkflowSection';
import FooterSection from '../components/FooterSection';
import MeetOurTeamSection from '../components/MeetOurTeamSection';
import ManifestoSection from '../components/ManifestoSection';
import CinematicShowcase from '../components/CinematicShowcase';

const HomePage = ({ setCurrentPage }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', backgroundColor: '#FFFFFF' }}>
            <HeroSection setCurrentPage={setCurrentPage} />
            <PixelCarouselSection setCurrentPage={setCurrentPage} />
            <StorySection setCurrentPage={setCurrentPage} />
            <ManifestoSection />
            <CinematicShowcase />
            <ServicesSection setCurrentPage={setCurrentPage} />
            <WorkflowSection />
            <MeetOurTeamSection />
        </div>
    );
};

export default HomePage;
