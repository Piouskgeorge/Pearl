import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './FooterSection.css';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
}

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
}

const FooterSection = ({ setCurrentPage }) => {
    return (
        <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="footer-section"
        >
            <div className="footer-content">
                {/* Main Content */}
                <div className="main-content">

                    {/* Left Content */}
                    <div className="left-content">
                        <motion.div
                            className="footer-section-label"
                            variants={itemVariants}
                            style={{ textTransform: 'uppercase', letterSpacing: '0.05em', color: '#9CA3AF', marginBottom: '24px' }}
                        >
                            Ready when you are.
                        </motion.div>

                        <div className="footer-headline-wrapper">
                            <motion.h2
                                className="footer-headline"
                                variants={itemVariants}
                                style={{ fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1.1, color: '#FFFFFF', fontWeight: 500, letterSpacing: '-0.02em', margin: '0 0 40px 0' }}
                            >
                                Let's build something<br />worth remembering.
                            </motion.h2>
                        </div>

                        <motion.div
                            variants={itemVariants}
                            style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}
                        >
                            <motion.div
                                className="footer-cta-button"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setCurrentPage && setCurrentPage('contact')}
                                style={{
                                    backgroundColor: '#FFFFFF',
                                    padding: '16px 32px',
                                    borderRadius: '99px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    cursor: 'pointer'
                                }}
                            >
                                <span className="footer-cta-text" style={{ color: '#000000', fontWeight: 500 }}>Start a Project →</span>
                            </motion.div>
                            <span style={{ color: '#9CA3AF', fontSize: '14px' }}>No pitch. No pressure. Just a real conversation.</span>
                        </motion.div>
                    </div>

                    {/* Right Content */}
                    <div className="right-content" style={{ display: 'flex', gap: '80px', paddingTop: '40px' }}>
                        <div className="navigation-menu" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {['Home', 'Services', 'Process', 'About', 'Contact'].map((item) => (
                                <motion.div
                                    key={item}
                                    className="nav-link"
                                    variants={itemVariants}
                                    onClick={() => setCurrentPage && setCurrentPage(item.toLowerCase() === 'home' || item.toLowerCase() === 'process' ? 'home' : item.toLowerCase())}
                                    style={{ color: '#FFFFFF', opacity: 0.8, cursor: 'pointer', fontSize: '15px' }}
                                    whileHover={{ opacity: 1, x: 4 }}
                                >
                                    {item}
                                </motion.div>
                            ))}
                        </div>

                        <div className="social-menu" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {[
                                { name: 'Twitter/X', url: 'https://twitter.com/kripio' },
                                { name: 'LinkedIn', url: 'https://linkedin.com/company/kripio' },
                                { name: 'Dribbble', url: 'https://dribbble.com/kripio' },
                            ].map((item) => (
                                <motion.a
                                    key={item.name}
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    variants={itemVariants}
                                    style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FFFFFF', opacity: 0.8, cursor: 'pointer', fontSize: '15px', textDecoration: 'none' }}
                                    whileHover={{ opacity: 1, x: 4 }}
                                >
                                    <span>{item.name}</span>
                                    <ArrowUpRight size={14} color="#FFFFFF" strokeWidth={2} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Footer Bottom */}
                <motion.div
                    className="footer-bottom"
                    variants={itemVariants}
                    style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '80px', paddingTop: '32px', display: 'flex', justifyContent: 'space-between', color: '#9CA3AF', fontSize: '14px' }}
                >
                    <div className="copyright">
                        © {new Date().getFullYear()} Kripio. All rights reserved.
                    </div>

                    <div className="footer-badge" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="footer-made-in-framer">Kripio — Built with precision.</span>
                    </div>
                </motion.div>

            </div>
        </motion.section>
    );
};

export default FooterSection;
