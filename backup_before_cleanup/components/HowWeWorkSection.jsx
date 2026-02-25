import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { ArrowUpRight, Zap, Target, PenTool, Code2, ShieldCheck, Rocket } from 'lucide-react';
import './HowWeWorkSection.css';

const steps = [
    {
        num: "01",
        title: "Discovery & Strategy",
        desc: "We begin by understanding your business goals, technical requirements, and growth vision. Through deep consultation and structured research, we identify the right opportunities to create measurable impact.",
        effort: "Strategic Alignment",
        progress: 85,
        align: "left",
        icon: <Target size={24} />
    },
    {
        num: "02",
        title: "Architecture & Planning",
        desc: "We design scalable system architecture, user flows, and technology stacks tailored for performance, security, and long-term expansion — before a single line of code is written.",
        effort: "Structural Precision",
        progress: 95,
        align: "right",
        icon: <Zap size={24} />
    },
    {
        num: "03",
        title: "Design & Experience",
        desc: "Our team crafts intuitive interfaces and premium digital experiences that balance usability with brand identity — every interaction designed to build trust and drive engagement.",
        effort: "Design Detail",
        progress: 100,
        align: "left",
        icon: <PenTool size={24} />
    },
    {
        num: "04",
        title: "Development & Integration",
        desc: "We build robust platforms using modern technologies, integrating APIs, AI systems, and automation pipelines to create seamless, high-performance functionality at scale.",
        effort: "Engineering Complexity",
        progress: 90,
        align: "right",
        icon: <Code2 size={24} />
    },
    {
        num: "05",
        title: "Testing & Optimization",
        desc: "Every product undergoes rigorous QA, performance profiling, and security audits. We stress-test edge cases so your users only experience the final, polished result.",
        effort: "Strict Validation",
        progress: 95,
        align: "left",
        icon: <ShieldCheck size={24} />
    },
    {
        num: "06",
        title: "Launch & Growth",
        desc: "After deployment, we continue to optimize, monitor, and scale your systems. Our commitment extends beyond go-live — we stay to ensure long-term stability and business growth.",
        effort: "Unwavering Dedication",
        progress: 100,
        align: "right",
        icon: <Rocket size={24} />
    }
];

const StepCard = ({ step, index }) => {
    const cardRef = useRef(null);
    const inView = useInView(cardRef, { margin: "-20%", once: true });

    return (
        <div className="hww-step-row" ref={cardRef}>
            {/* The Dot / Icon on the timeline */}
            <motion.div
                className="hww-timeline-dot"
                initial={{ backgroundColor: '#ffffff', borderColor: '#E5E7EB', scale: 0.8, opacity: 0 }}
                animate={inView ? {
                    backgroundColor: '#ffffff',
                    borderColor: '#3f2b96',
                    boxShadow: '0 0 20px rgba(168, 192, 255, 0.6)',
                    scale: 1,
                    opacity: 1
                } : {}}
                transition={{ duration: 0.6, type: "spring", bounce: 0.5 }}
            >
                <motion.div
                    className="hww-timeline-icon"
                    initial={{ color: '#9CA3AF' }}
                    animate={{ color: inView ? '#3f2b96' : '#9CA3AF' }}
                    transition={{ duration: 0.4 }}
                >
                    {step.icon}
                </motion.div>
            </motion.div>

            {/* Content Card */}
            <motion.div
                className="hww-content-card"
                initial={{ opacity: 0, x: step.align === 'left' ? -50 : 50, y: 20 }}
                animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ duration: 0.8, type: "spring", bounce: 0.3, delay: 0.1 }}
            >
                <div className="hww-card-header">
                    <span className="hww-step-badge">Phase {step.num}</span>
                    <h3>{step.title}</h3>
                </div>

                <p>{step.desc}</p>

                {/* Animated Effort Meter */}
                <div className="hww-effort-label">
                    <span>{step.effort}</span>
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.5 }}
                    >
                        {step.progress}%
                    </motion.span>
                </div>
                <div className="hww-effort-bar-bg">
                    <motion.div
                        className="hww-effort-bar-fg"
                        initial={{ scaleX: 0 }}
                        animate={inView ? { scaleX: step.progress / 100 } : {}}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                    />
                </div>
            </motion.div>
        </div>
    );
};

const HowWeWorkSection = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 20,
        restDelta: 0.001
    });

    const bgOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.8, 0.3]);

    return (
        <section className="hww-section" ref={sectionRef}>
            {/* Pearl Gradient Background */}
            <motion.div className="hww-gradient-bg" style={{ opacity: bgOpacity }} />

            <div className="hww-content-wrapper">
                <div className="hww-header">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className="hww-badge"
                    >
                        Behind Your Investment
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        How We Work
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Every engagement follows a structured, transparent process designed to eliminate uncertainty and deliver results. From strategy to deployment — you always know what’s happening and why.
                    </motion.p>
                </div>

                <div className="hww-timeline-container">
                    {/* The static background line */}
                    <div className="hww-central-line-bg" />

                    {/* The dynamic animated line filling up as you scroll */}
                    <motion.div
                        className="hww-central-line-fg"
                        style={{ scaleY: smoothProgress }}
                    />

                    <div className="hww-steps-wrapper">
                        {steps.map((step, index) => (
                            <StepCard key={index} step={step} index={index} />
                        ))}
                    </div>
                </div>

                {/* Closing CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hww-cta-container"
                >
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(63, 43, 150, 0.15)' }}
                        whileTap={{ scale: 0.95 }}
                        className="hww-cta-btn"
                    >
                        Start Your Project <ArrowUpRight size={20} />
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default HowWeWorkSection;
