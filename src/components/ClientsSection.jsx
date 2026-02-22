import React from 'react';
import { motion } from 'framer-motion';
import './ClientsSection.css';

const logos = [
    {
        id: 1,
        content: <span style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: '"Inter", sans-serif' }}>Ziggo</span>
    },
    {
        id: 2,
        content: (
            <svg viewBox="0 0 24 24" width="56" height="56" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93" />
            </svg>
        )
    },
    {
        id: 3,
        content: (
            <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor">
                <path d="M12 12 Q 12 2 22 2 Q 22 12 12 12 M12 12 Q 22 12 22 22 Q 12 22 12 12 M12 12 Q 12 22 2 22 Q 2 12 12 12 M12 12 Q 2 12 2 2 Q 12 2 12 12" />
            </svg>
        )
    },
    {
        id: 4,
        content: <span style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: '"Inter", sans-serif' }}>dazzle</span>
    },
    {
        id: 5,
        content: (
            <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M 10 2 A 10 10 0 0 0 10 22 M 7 5 A 7 7 0 0 0 7 19 M 4 8 A 4 4 0 0 0 4 16" />
                <path d="M 14 2 A 10 10 0 0 1 14 22 M 17 5 A 7 7 0 0 1 17 19 M 20 8 A 4 4 0 0 1 20 16" />
            </svg>
        )
    },
    {
        id: 6,
        content: (
            <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor">
                <circle cx="12" cy="12" r="11.5" />
                <path d="M12 4 C12 9.5 9.5 12 4 12 C9.5 12 12 14.5 12 20 C12 14.5 14.5 12 20 12 C14.5 12 12 9.5 12 4 Z" fill="#FFFFFF" />
            </svg>
        )
    },
    {
        id: 7,
        content: <span style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: '"Inter", sans-serif' }}>copay</span>
    },
    {
        id: 8,
        content: <span style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: '"Inter", sans-serif' }}>e.xodus</span>
    },
    {
        id: 9,
        content: (
            <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <ellipse cx="12" cy="12" rx="4" ry="10" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
            </svg>
        )
    },
    {
        id: 10,
        content: <span style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.04em', fontFamily: '"Inter", sans-serif' }}>ket:ko</span>
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.4, ease: "easeOut" }
    }
};

const ClientsSection = () => {
    return (
        <section className="clients-section">
            <div className="clients-content-wrapper">
                {/* Scroll-Triggered Slide-In Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{ textAlign: 'center', marginBottom: '64px' }}
                >
                    <h2 style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em', color: '#6B7280', textTransform: 'uppercase', margin: 0, fontFamily: '"Inter", sans-serif' }}>
                        Trusted by industry leaders
                    </h2>
                </motion.div>

                <motion.div
                    className="logos-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-10%" }}
                >
                    {logos.map((logo) => (
                        <motion.div
                            key={logo.id}
                            className="logo-item"
                            variants={itemVariants}
                        >
                            {logo.content}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ClientsSection;
