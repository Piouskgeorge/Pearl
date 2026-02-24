import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import TeamGridSection from '../components/TeamGridSection';
import TeamMasonrySection from '../components/TeamMasonrySection';

const services = [
    {
        id: "01",
        title: "Web Platforms",
        headline: "Scale without friction.",
        content: "We engineer complex SaaS platforms, enterprise portals, and high-performance web applications designed to handle millions of requests reliably. Modern architecture. Zero templates. Every line written for your product.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&fit=crop",
        tags: ["React architecture", "Node.js microservices", "Cloud Infrastructure"]
    },
    {
        id: "02",
        title: "Native Mobile",
        headline: "Pocket-sized powerhouses.",
        content: "Native iOS and Android applications engineered for speed, reliability, and long-term maintainability at scale. We focus on 60fps animations, offline support, and deep OS integrations to create premium experiences.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80&fit=crop",
        tags: ["iOS Swift", "Android Kotlin", "React Native Hybrid"]
    },
    {
        id: "03",
        title: "AI Integration",
        headline: "Intelligence applied.",
        content: "Custom machine learning models, autonomous AI agents, and intelligent automation systems built for real enterprise problems. From predictive analytics to LLM-powered internal tools, we make AI practical and profitable.",
        image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&q=80&fit=crop",
        tags: ["LLM Workflows", "Computer Vision", "Data Engineering"]
    },
    {
        id: "04",
        title: "System Design",
        headline: "Logic made visible.",
        content: "Interfaces designed from user research first. Premium, pixel-perfect, and purposeful — because great design drives conversion. We deliver comprehensive design systems and interactive prototypes that developers love.",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=80&fit=crop",
        tags: ["Figma Systems", "User Research", "Prototyping"]
    }
];

const ServicesPage = ({ setCurrentPage }) => {
    return (
        <div style={{ backgroundColor: '#FCFCFA', width: '100%', minHeight: '100vh', color: '#000000' }}>

            {/* Massive Hero Section for Services */}
            <div style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '15%', left: '10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(0,0,0,0.03) 0%, rgba(255,255,255,0) 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

                <div style={{ textAlign: 'center', zIndex: 10, padding: '0 40px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        style={{ fontSize: '13px', fontWeight: 600, color: '#6B7280', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}
                    >
                        Capabilities
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontSize: 'clamp(56px, 10vw, 140px)',
                            fontWeight: 500,
                            letterSpacing: '-0.04em',
                            lineHeight: 0.9,
                            margin: '0 0 32px 0',
                            color: '#000000',
                        }}
                    >
                        We engineer <br /> <span style={{ color: '#9CA3AF' }}>advantage.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        style={{ fontSize: '20px', color: '#6B7280', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}
                    >
                        Deep technical expertise across the modern application stack. Concept to deployment.
                    </motion.p>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
                >
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9CA3AF' }}>Scroll</span>
                    <div style={{ width: '1px', height: '40px', backgroundColor: '#E5E7EB', overflow: 'hidden' }}>
                        <motion.div
                            animate={{ y: [0, 40] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            style={{ width: '100%', height: '50%', backgroundColor: '#000000' }}
                        />
                    </div>
                </motion.div>
            </div>

            {/* Sticky Parallax Service Blocks */}
            <div style={{ position: 'relative', paddingBottom: '120px' }}>
                {services.map((service, index) => {
                    return (
                        <ServiceBlock key={service.id} service={service} index={index} total={services.length} />
                    );
                })}
            </div>

            {/* Meet Our Team Sections added per request on Process page */}
            <div style={{ backgroundColor: '#FFFFFF' }}>
                <TeamGridSection />
                <TeamMasonrySection />
            </div>

            {/* Footer CTA area matched to light theme */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '160px 40px', textAlign: 'center', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 500, color: '#000000', marginBottom: '48px', letterSpacing: '-0.03em', lineHeight: 1.1 }}
                >
                    Ready to build?
                </motion.h2>
                <motion.button
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    onClick={() => setCurrentPage('contact')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        padding: '20px 48px',
                        backgroundColor: '#000000',
                        color: '#FFFFFF',
                        borderRadius: '99px',
                        fontSize: '18px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '12px'
                    }}
                >
                    Start a Project <ArrowUpRight size={20} />
                </motion.button>
            </div>
        </div>
    );
};

// Extracted Component for the Parallax Logic
const ServiceBlock = ({ service, index, total }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Deeper parallax effects for creative light theme
    const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.05, 0.95]);
    const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

    return (
        <div ref={containerRef} style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px 40px', position: 'relative' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', gap: '80px', alignItems: 'center', flexWrap: 'wrap', flexDirection: index % 2 !== 0 ? 'row-reverse' : 'row' }}>

                {/* Visual Side */}
                <motion.div
                    style={{
                        flex: '1.2',
                        minWidth: '300px',
                        height: '70vh',
                        position: 'relative',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        backgroundColor: '#F3F4F6',
                        boxShadow: '0 24px 64px rgba(0,0,0,0.06)'
                    }}
                >
                    <motion.img
                        src={service.image}
                        alt={service.title}
                        style={{ width: '120%', height: '120%', objectFit: 'cover', y, scale, rotate, marginLeft: '-10%', marginTop: '-10%' }}
                    />
                    {/* Overlay gradient for premium feel (even on light theme the image shadow logic dictates a dark fade for white text readability) */}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 50%)' }} />

                    <div style={{ position: 'absolute', bottom: '40px', left: '40px', right: '40px' }}>
                        <div style={{ fontSize: 'clamp(80px, 12vw, 160px)', fontWeight: 700, lineHeight: 0.8, letterSpacing: '-0.04em', color: 'rgba(255,255,255,0.4)', fontFamily: '"Arial Black", Impact, sans-serif' }}>
                            {service.id}
                        </div>
                    </div>
                </motion.div>

                {/* Text Side */}
                <div style={{ flex: '1', minWidth: '300px', padding: '40px 0' }}>
                    <motion.div
                        initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h2 style={{ fontSize: '24px', fontWeight: 600, color: '#6B7280', marginBottom: '16px', fontFamily: '"Inter", sans-serif' }}>
                            {service.title}
                        </h2>
                        <h3 style={{ fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 500, color: '#000000', marginBottom: '32px', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                            {service.headline}
                        </h3>
                        <p style={{ fontSize: '18px', color: '#6B7280', lineHeight: 1.7, marginBottom: '48px', maxWidth: '500px' }}>
                            {service.content}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '32px' }}>
                            <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9CA3AF', fontWeight: 600 }}>Included Expertise</span>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                                {service.tags.map(tag => (
                                    <div key={tag} style={{ padding: '8px 16px', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '4px', fontSize: '14px', color: '#000000', backgroundColor: '#FFFFFF', fontWeight: 500 }}>
                                        {tag}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </div>
    );
};

export default ServicesPage;
