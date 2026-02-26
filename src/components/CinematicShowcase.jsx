import React, { useRef, useEffect } from 'react';
import { useInView } from 'framer-motion';
import webDevVideo from '../videos/Web development.mp4';
import appDevVideo from '../videos/App Development.mp4';
import aiAgentVideo from '../videos/AI Agent.mp4';
import './CinematicShowcase.css';

const services = [
    {
        title: 'Web Development',
        videoUrl: webDevVideo,
        description: 'Scalable, high-performance web experiences built for the modern digital landscape.',
    },
    {
        title: 'App Development',
        videoUrl: appDevVideo,
        description: 'Intuitive native and cross-platform mobile applications crafted with precision.',
    },
    {
        title: 'AI Agents',
        videoUrl: aiAgentVideo,
        description: 'Intelligent automation systems driving the next generation of business efficiency.',
    },
];

const CinematicVideoCard = ({ service }) => {
    const videoRef = useRef(null);
    const videoPlayRef = useRef(null);
    const isPlaying = useInView(videoPlayRef, { margin: '-30% 0px -30% 0px' });

    useEffect(() => {
        if (!videoRef.current) return;
        if (isPlaying) videoRef.current.play().catch(() => {});
        else videoRef.current.pause();
    }, [isPlaying]);

    return (
        <div className="cs-card">
            <h3 className="cs-title">{service.title}</h3>
            <div ref={videoPlayRef} className="cs-video-frame">
                <video
                    ref={videoRef}
                    className="cs-video"
                    src={service.videoUrl}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                />
            </div>
            <p className="cs-description">{service.description}</p>
        </div>
    );
};

const CinematicShowcase = () => (
    <section className="cs-section">
        <div className="cs-container">
            {services.map((service, i) => (
                <CinematicVideoCard key={i} service={service} />
            ))}
        </div>
    </section>
);

export default CinematicShowcase;
