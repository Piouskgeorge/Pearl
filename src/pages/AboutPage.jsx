import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import TeamGridSection from '../components/TeamGridSection';
import TeamMasonrySection from '../components/TeamMasonrySection';

const RevealLine = ({ children, delay = 0, style = {} }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-40px' });
    return (
        <div ref={ref} style={{ overflow: 'hidden', ...style }}>
            <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : {}}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay }}
            >
                {children}
            </motion.div>
        </div>
    );
};

const ValueCard = ({ index, title, description, delay }) => {
    const [hovered, setHovered] = useState(false);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                position: 'relative', overflow: 'hidden', padding: '48px',
                borderRadius: '20px', backgroundColor: hovered ? '#000000' : '#F5F5F5',
                border: '1px solid', borderColor: hovered ? 'transparent' : '#EBEBEB',
                cursor: 'default', transition: 'background-color 0.4s ease, border-color 0.4s ease',
            }}
        >
            <motion.div
                animate={{ x: hovered ? '0%' : '-100%' }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #111 0%, #000 100%)', zIndex: 0 }}
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    fontSize: '64px', fontWeight: 700, lineHeight: 1,
                    color: hovered ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                    fontFamily: '"Inter", sans-serif', letterSpacing: '-0.04em',
                    marginBottom: '40px', transition: 'color 0.4s ease', userSelect: 'none',
                }}>
                    {String(index).padStart(2, '0')}
                </div>
                <h3 style={{
                    fontSize: '22px', fontWeight: 600, letterSpacing: '-0.02em',
                    color: hovered ? '#FFFFFF' : '#000000', marginBottom: '16px',
                    fontFamily: '"Inter", sans-serif', transition: 'color 0.4s ease',
                }}>
                    {title}
                </h3>
                <p style={{
                    fontSize: '15px', lineHeight: 1.65,
                    color: hovered ? 'rgba(255,255,255,0.6)' : '#6B7280',
                    fontFamily: '"Inter", sans-serif', transition: 'color 0.4s ease',
                }}>
                    {description}
                </p>
            </div>
        </motion.div>
    );
};

const values = [
    { title: 'Craft Over Speed', description: 'We build every product as if our name depends on it — because it does. Clean architecture, tested code, and deliberate design decisions that hold up under real-world pressure.' },
    { title: 'Outcomes, Not Output', description: "We don't measure success by lines of code or screens delivered. We measure it by the impact on your business — growth, efficiency, conversion, and retention." },
    { title: 'True Partnership', description: 'We embed into your goals, not just your backlog. Your deadlines, your users, your market — we treat them as our own from day one until long after launch.' },
    { title: 'Always at the Frontier', description: 'AI agents, modern web systems, and intelligent automation — we stay ahead of the curve not for novelty, but because the right tools give our clients an unfair advantage.' },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const AboutPage = ({ setCurrentPage }) => {
    return (
        <motion.div
            style={{ paddingTop: '160px', paddingBottom: '120px', minHeight: '100vh', backgroundColor: '#FFFFFF' }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 40px', textAlign: 'center' }}>
                <motion.div variants={itemVariants} style={{ fontSize: '13px', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px' }}>
                    Who We Are
                </motion.div>
                <motion.h1 variants={itemVariants} style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 500, letterSpacing: '-0.03em', margin: '0 0 40px 0', lineHeight: 1.1 }}>
                    Built by Kripio.
                </motion.h1>
                <motion.p variants={itemVariants} style={{ fontSize: '20px', color: '#6B7280', lineHeight: 1.6, marginBottom: '80px' }}>
                    We are a focused technology team building web platforms, mobile apps, and AI agents for founders, startups, and businesses that refuse to settle for average digital products.
                </motion.p>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', marginBottom: '120px' }}>
                <div style={{ marginBottom: '64px', textAlign: 'center' }}>
                    <RevealLine>
                        <span style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9CA3AF' }}>What We Stand For</span>
                    </RevealLine>
                    <RevealLine delay={0.08} style={{ marginTop: '16px' }}>
                        <h2 style={{ fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 500, letterSpacing: '-0.03em', color: '#000000', lineHeight: 1.1, margin: 0 }}>
                            Four principles that shape every decision.
                        </h2>
                    </RevealLine>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                    {values.map((v, i) => (
                        <ValueCard key={i} index={i + 1} title={v.title} description={v.description} delay={i * 0.08} />
                    ))}
                </div>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 40px', textAlign: 'center' }}>
                <motion.h2 variants={itemVariants} style={{ fontSize: '32px', fontWeight: 500, color: '#000000', marginBottom: '24px', letterSpacing: '-0.02em' }}>
                    A tight-knit team of developers, designers, and AI engineers — working with one standard: ship work that actually moves the needle.
                </motion.h2>

                <motion.div variants={itemVariants} style={{ marginTop: '64px' }}>
                    <motion.button
                        onClick={() => setCurrentPage('contact')}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{ padding: '16px 32px', backgroundColor: '#000000', color: '#FFFFFF', borderRadius: '99px', fontSize: '16px', fontWeight: 500, cursor: 'pointer', border: 'none' }}
                    >
                        Start a conversation →
                    </motion.button>
                </motion.div>
            </div>

            {/* Added BOTH Team Sections explicitly per user request */}
            <div style={{ marginTop: '0px', marginBottom: '0px' }}>
                <TeamGridSection />
                <TeamMasonrySection />
            </div>

        </motion.div>
    );
};

export default AboutPage;
