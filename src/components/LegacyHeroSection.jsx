import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import heroDashboardImg from '../images/case-studies/hero_dashboard.png';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
}

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
}

const LegacyHeroSection = () => {
    return (
        <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="legacy-hero-section"
            style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '80px 40px',
                backgroundColor: '#FFFFFF',
                boxSizing: 'border-box',
            }}
        >
            <motion.div variants={itemVariants} style={{ width: '100%', maxWidth: '1200px', marginBottom: '16px' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Featured Case Study
                </div>
            </motion.div>

            {/* Card Container */}
            <motion.div
                variants={itemVariants}
                whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(0,0,0,0.08)" }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                style={{
                    width: '100%',
                    maxWidth: '1200px',
                    aspectRatio: '16/9',
                    backgroundColor: '#111111',
                    borderRadius: '24px',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    marginBottom: '32px'
                }}
            >
                {/* Dashboard Visual */}
                <div
                    style={{
                        position: 'absolute',
                        top: 0, left: 0, width: '100%', height: '100%'
                    }}
                >
                    <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        src={heroDashboardImg}
                        alt="Kripio Intelligent Operations Platform — dashboard screenshot"
                        loading="lazy"
                        decoding="async"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center top',
                            display: 'block'
                        }}
                    />
                    {/* Gradient overlay so text reads cleanly without killing image quality */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.3) 55%, rgba(0,0,0,0) 100%)',
                        pointerEvents: 'none'
                    }} />
                </div>

                {/* Bottom Left Content (Inside Card) */}
                <div style={{ position: 'absolute', bottom: '40px', left: '40px', zIndex: 1, maxWidth: '600px', paddingRight: '40px' }}>
                    <div style={{ fontSize: '14px', color: '#FFFFFF', fontWeight: 600, marginBottom: '8px', opacity: 0.9 }}>
                        AI-Powered Business Automation System
                    </div>
                    <div style={{ fontSize: '32px', color: '#FFFFFF', fontWeight: 600, marginBottom: '16px', lineHeight: 1.2 }}>
                        Kripio Intelligent Operations Platform
                    </div>
                    <div style={{ fontSize: '16px', color: '#FFFFFF', opacity: 0.8, lineHeight: 1.6, marginBottom: '24px' }}>
                        We engineered a unified digital platform that connects workflows, automates repetitive processes, and delivers real-time operational insights across departments. The system improved execution speed, reduced manual workload, and enabled smarter decision-making through intelligent automation and analytics.
                    </div>
                    <div style={{ fontSize: '12px', color: '#FFFFFF', opacity: 0.6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        AI · Automation · Web Platform · Analytics · Integration
                    </div>
                </div>

                <div style={{
                    position: 'absolute',
                    top: '40px',
                    right: '40px',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 1
                }}>
                    <ArrowUpRight size={20} color="#000000" strokeWidth={2} />
                </div>
            </motion.div>

        </motion.section>
    );
};

export default LegacyHeroSection;
