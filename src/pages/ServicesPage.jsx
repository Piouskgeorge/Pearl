import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';


const services = [
    {
        id: "01",
        title: "Web Development",
        headline: "Built to perform at scale.",
        content: "We build fast, scalable web platforms that turn visitors into customers. SaaS dashboards, e-commerce engines, enterprise portals — every product is engineered with clean architecture and zero templates. Your website isn't a brochure. It's your highest-performing sales channel.",
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&q=80&fit=crop",
        tags: ["React / Next.js", "Node.js & REST APIs", "Cloud Deployment", "Performance Optimization"]
    },
    {
        id: "02",
        title: "App Development",
        headline: "Mobile apps users keep.",
        content: "Native iOS and Android apps engineered for retention, not just downloads. We obsess over every interaction — from first tap to thousandth session. 60fps fluidity, offline-first architecture, and deep device integrations that make your app feel like it belongs on the home screen.",
        image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=1200&q=80&fit=crop",
        tags: ["iOS & Android Native", "React Native", "App Store Launch", "Push & Realtime Sync"]
    },
    {
        id: "03",
        title: "AI Agents",
        headline: "Automation that thinks.",
        content: "Custom AI agents that eliminate bottlenecks, cut overheads, and unlock revenue streams you didn't know existed. Not chatbots. Autonomous systems that reason, act, and adapt — trained on your data, integrated into your workflow, and built to scale with your business.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80&fit=crop",
        tags: ["LLM Agents & Pipelines", "Workflow Automation", "RAG & Knowledge Bases", "API Orchestration"]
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
                        What We Do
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
                    We build what<br /> <span style={{ color: '#9CA3AF' }}>moves your business.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        style={{ fontSize: '20px', color: '#6B7280', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}
                    >
                        Web platforms. Mobile apps. AI agents. Three disciplines. One obsessive standard.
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

            {/* Footer CTA area matched to light theme */}
            <div style={{ backgroundColor: '#FFFFFF', padding: '160px 40px', textAlign: 'center', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 500, color: '#000000', marginBottom: '48px', letterSpacing: '-0.03em', lineHeight: 1.1 }}
                >
                    Your next product<br />starts here.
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
