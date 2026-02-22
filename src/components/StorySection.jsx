import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './StorySection.css';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const StorySection = ({ setCurrentPage }) => {
    return (
        <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="story-section"
            style={{ padding: 'var(--section-padding-desktop, 120px) var(--site-padding-x-desktop, 80px)' }}
        >
            <div className="content-wrapper">

                {/* Left Column: Label */}
                <motion.div
                    className="section-label"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '13px', color: '#6B7280', fontWeight: 600 }}
                >
                    About Kripio
                </motion.div>

                {/* Center Column: Headline */}
                <div className="headline-wrapper">
                    <h1 style={{ margin: 0 }}>
                        <motion.span className="headline-text" variants={itemVariants}>
                            We are an enterprise
                        </motion.span>
                        <br />
                        <motion.span className="headline-text gray" variants={itemVariants}>
                            technology partner
                        </motion.span>
                        <br />
                        <motion.span className="headline-text" variants={itemVariants}>
                            driven by craft.
                        </motion.span>
                    </h1>

                    <motion.p variants={itemVariants} style={{ fontSize: '16px', color: '#6B7280', maxWidth: '600px', lineHeight: 1.6, marginTop: '40px', fontFamily: '"Inter", sans-serif' }}>
                        Kripio is not a development shop. We are a strategic technology partner for companies building at the edge of what's possible — where AI, design, and engineering meet without compromise.
                    </motion.p>

                    <motion.p variants={itemVariants} style={{ fontSize: '16px', color: '#6B7280', maxWidth: '600px', lineHeight: 1.6, marginTop: '20px', fontFamily: '"Inter", sans-serif' }}>
                        Every engagement is a partnership. We embed with your team, understand your domain deeply, and deliver systems built to last.
                    </motion.p>

                    <motion.div variants={itemVariants} style={{ display: 'flex', gap: '64px', marginTop: '64px' }}>
                        <div>
                            <div style={{ fontSize: '32px', fontWeight: 600, color: '#000000', fontFamily: '"Inter", sans-serif' }}>50+</div>
                            <div style={{ fontSize: '13px', color: '#6B7280', marginTop: '4px', fontFamily: '"Inter", sans-serif' }}>Enterprise Projects</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '32px', fontWeight: 600, color: '#000000', fontFamily: '"Inter", sans-serif' }}>8+</div>
                            <div style={{ fontSize: '13px', color: '#6B7280', marginTop: '4px', fontFamily: '"Inter", sans-serif' }}>Years of Craft</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '32px', fontWeight: 600, color: '#000000', fontFamily: '"Inter", sans-serif' }}>99%</div>
                            <div style={{ fontSize: '13px', color: '#6B7280', marginTop: '4px', fontFamily: '"Inter", sans-serif' }}>Client Retention</div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: CTA */}
                <motion.div
                    className="cta-wrapper"
                    variants={itemVariants}
                >
                    <div
                        className="cta-link"
                        onClick={() => setCurrentPage && setCurrentPage('about')}
                        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                        <motion.span
                            className="cta-text"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Our Story →
                        </motion.span>
                        <ArrowUpRight size={18} color="#000000" strokeWidth={2} />
                    </div>
                </motion.div>

            </div>
        </motion.section>
    );
};

export default StorySection;
