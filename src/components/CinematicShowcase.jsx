import React, { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import webDevVideo from '../videos/Web development.mp4';
import appDevVideo from '../videos/App Development.mp4';
import aiAgentVideo from '../videos/AI Agent.mp4';
import './CinematicShowcase.css';

const services = [
    {
        title: 'Web Development',
        videoUrl: webDevVideo,
        description: 'Scalable, high-performance web experiences built for the modern digital landscape.'
    },
    {
        title: 'App Development',
        videoUrl: appDevVideo,
        description: 'Intuitive native and cross-platform mobile applications crafted with precision.'
    },
    {
        title: 'AI Agents',
        videoUrl: aiAgentVideo,
        description: 'Intelligent automation systems driving the next generation of business efficiency.'
    }
];

const CinematicVideoCard = ({ service }) => {
    const videoRef = useRef(null);
    const containerRef = useRef(null);
    // Trigger when 30% of the element is visible in the viewport
    const isInView = useInView(containerRef, { margin: "-30% 0px -30% 0px" });

    // Autoplay logic tied to scroll intersection
    useEffect(() => {
        if (videoRef.current) {
            if (isInView) {
                videoRef.current.play().catch(err => console.log('Autoplay prevented by browser', err));
            } else {
                videoRef.current.pause();
            }
        }
    }, [isInView]);

    return (
        <motion.div
            ref={containerRef}
            className="cinematic-card-wrapper"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="cinematic-video-container">
                <video
                    ref={videoRef}
                    className="cinematic-service-video"
                    src={service.videoUrl}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                />
            </div>
            <div className="cinematic-service-info">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="cinematic-service-title"
                >
                    {service.title}
                </motion.h3>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="cinematic-service-description"
                >
                    {service.description}
                </motion.p>
            </div>
        </motion.div>
    );
};

const CinematicShowcase = () => {
    return (
        <section className="cinematic-showcase-section">
            <div className="cinematic-showcase-container">
                {services.map((service, index) => (
                    <CinematicVideoCard key={index} service={service} />
                ))}
            </div>
        </section>
    );
};

export default CinematicShowcase;
