import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import './StorySection.css';

const CountUp = ({ target, suffix = '', isInView }) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (!isInView) return;
        let startTime = null;
        const duration = 2200;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [isInView, target]);
    return <span>{count}{suffix}</span>;
};

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const StorySection = ({ setCurrentPage }) => {
    const statsRef = useRef(null);
    const isInView = useInView(statsRef, { once: true });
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
                            We exist for
                        </motion.span>
                        <br />
                        <motion.span className="headline-text gray" variants={itemVariants}>
                            those who refuse
                        </motion.span>
                        <br />
                        <motion.span className="headline-text" variants={itemVariants}>
                            to build ordinary.
                        </motion.span>
                    </h1>

                    <motion.p variants={itemVariants} style={{ fontSize: '16px', color: '#6B7280', maxWidth: '600px', lineHeight: 1.6, marginTop: '40px', fontFamily: '"Inter", sans-serif' }}>
                        Kripio is not a vendor. We are the strategic partner you call when it has to be right — not just good. We embed in your world, understand your domain at depth, and build solutions that outlast every trend.
                    </motion.p>

                    <motion.p variants={itemVariants} style={{ fontSize: '16px', color: '#6B7280', maxWidth: '600px', lineHeight: 1.6, marginTop: '20px', fontFamily: '"Inter", sans-serif' }}>
                        We take on fewer clients to give more to each one. Every engagement is measured not by delivery dates, but by outcomes that actually move your business forward.
                    </motion.p>

                    <motion.div variants={itemVariants} style={{ display: 'flex', gap: '64px', marginTop: '64px' }} ref={statsRef}>
                        <div>
                            <div style={{ fontSize: '32px', fontWeight: 600, color: '#000000', fontFamily: '"Inter", sans-serif' }}>
                                <CountUp target={50} suffix="+" isInView={isInView} />
                            </div>
                            <div style={{ fontSize: '13px', color: '#6B7280', marginTop: '4px', fontFamily: '"Inter", sans-serif' }}>Enterprise Projects</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '32px', fontWeight: 600, color: '#000000', fontFamily: '"Inter", sans-serif' }}>
                                <CountUp target={8} suffix="+" isInView={isInView} />
                            </div>
                            <div style={{ fontSize: '13px', color: '#6B7280', marginTop: '4px', fontFamily: '"Inter", sans-serif' }}>Years of Craft</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '32px', fontWeight: 600, color: '#000000', fontFamily: '"Inter", sans-serif' }}>
                                <CountUp target={99} suffix="%" isInView={isInView} />
                            </div>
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
