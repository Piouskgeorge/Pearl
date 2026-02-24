import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import './HowWeWorkEmotional.css';

// --- Reusable Micic Components ---

const TooltipStory = ({ active, title, text, x, y }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        style={{
            position: 'absolute',
            left: x, top: y,
            background: 'rgba(253, 251, 247, 0.95)',
            border: '0.5px solid var(--micic-line-accent)',
            padding: '16px',
            width: '240px',
            pointerEvents: 'none',
            zIndex: 100,
            backdropFilter: 'blur(10px)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
        }}
    >
        <div className="micic-mono" style={{ marginBottom: '8px' }}>{title}</div>
        <div className="micic-text" style={{ fontSize: '12px' }}>{text}</div>
    </motion.div>
);

const HumanDot = ({ size = 2, x, y, title, text }) => {
    const [hover, setHover] = useState(false);
    return (
        <div style={{ position: 'absolute', left: x, top: y }}>
            <div className={`data-dot dot-${size}pt`} />
            <div
                className="dot-hover-area"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
            />
            {hover && <TooltipStory active={true} title={title} text={text} x={16} y={-8} />}
        </div>
    );
};


// --- Layer Components ---

const Layer01 = ({ scrollProgress }) => {
    // Dash calculations
    const dashes = Array.from({ length: 247 });

    return (
        <div className="layer-box">
            <div>
                <div className="layer-header">
                    <div className="moon-phase">
                        <motion.div
                            className="moon-crescent"
                            style={{ x: useTransform(scrollProgress, [0, 1], [0, 20]) }}
                        />
                    </div>
                    <div className="micic-mono">3:47 AM</div>
                </div>

                <h2 className="micic-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    The Night We Understood
                </h2>

                <p className="micic-text" style={{ marginBottom: '40px' }}>
                    We read every word about your brand. Every review. Every competitor. Every dream you've ever whispered.
                </p>

                <div className="data-dash-container">
                    {dashes.map((_, i) => (
                        <motion.div
                            key={i}
                            className="data-dash"
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: Math.random() * 2 }}
                        />
                    ))}
                </div>
                <div className="micic-mono" style={{ marginTop: '16px', opacity: 0.5 }}>247 dimensions analyzed</div>
            </div>

            <div style={{ position: 'relative', height: '100%', minHeight: '300px' }}>
                {/* Simulated sentiment wave */}
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <motion.path
                        d="M 0 50 Q 25 20, 50 50 T 100 50"
                        fill="none"
                        stroke="var(--micic-line-base)"
                        strokeWidth="0.5"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                    />
                </svg>
                <HumanDot size={4} x="50%" y="50%" title="Core Insight" text="The moment we found the gap in your market's emotional landscape." />
                <HumanDot size={3} x="25%" y="35%" title="Sentiment Shift" text="Analyzing 1,284 touchpoints." />
            </div>
        </div>
    );
};

const Layer02 = ({ scrollProgress }) => {
    const rotateX = useTransform(scrollProgress, [0, 1], [60, 40]);
    const rotateZ = useTransform(scrollProgress, [0, 1], [-45, -30]);

    return (
        <div className="layer-box" style={{ direction: 'rtl' }}>
            <div style={{ direction: 'ltr' }}>
                <div className="layer-header">
                    <div className="micic-mono">DAWN BREAKS — 5:23 AM</div>
                </div>
                <h2 className="micic-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    The Blueprint of Trust
                </h2>
                <p className="micic-text">
                    Before we build anything, we build certainty. Every decision mapped. Every path planned. Trust isn't given. It's architected.
                </p>
                <div style={{ marginTop: '40px' }}>
                    <div className="micic-mono" style={{ marginBottom: '8px' }}>[ ∘ ] Strategy Grid • 6 Threads</div>
                    <div className="micic-mono" style={{ marginBottom: '8px' }}>[ ∘ ] User Paths • 9 Journeys</div>
                    <div className="micic-mono">[ ∘ ] Risk Mitigation • 23 Safeguards</div>
                </div>
            </div>

            <div className="architectural-layers" style={{ direction: 'ltr' }}>
                <motion.div style={{ rotateX, rotateZ, y: -40, zIndex: 4 }} className="arch-layer">
                    {/* Strategy grid diagram */}
                    <svg width="100%" height="100%"><line x1="0" y1="0" x2="100%" y2="100%" stroke="var(--micic-line-accent)" strokeWidth="0.5" /></svg>
                </motion.div>
                <motion.div style={{ rotateX, rotateZ, y: -20, zIndex: 3 }} className="arch-layer" />
                <motion.div style={{ rotateX, rotateZ, y: 0, zIndex: 2 }} className="arch-layer" />
                <motion.div style={{ rotateX, rotateZ, y: 20, zIndex: 1 }} className="arch-layer" />
            </div>
        </div>
    );
};

const Layer03 = () => {
    return (
        <div className="layer-box">
            <div>
                <div className="layer-header">
                    <div className="micic-mono">10:22 AM — GOLDEN HOUR</div>
                </div>
                <h2 className="micic-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    The Hour of Beauty
                </h2>
                <p className="micic-text">
                    This is where we fall in love with your vision. Every color chosen with intention. Every pixel placed with care. Beauty is not decoration. Beauty is respect for the user.
                </p>
            </div>

            <div className="chromatic-grid">
                {['P', 'S', 'T', 'U', 'D'].map((letter, i) => (
                    <div className="chromatic-cell" key={i}>
                        <motion.div
                            className="chromatic-fill"
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: [0, Math.random() * 0.5 + 0.3, Math.random() * 0.8 + 0.2] }}
                            transition={{ duration: 4, repeat: Infinity, repeatType: "mirror", delay: i * 0.2 }}
                        />
                        <span className="micic-mono" style={{ position: 'relative', zIndex: 2 }}>{letter}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Layer04 = () => {
    return (
        <div className="layer-box" style={{ direction: 'rtl' }}>
            <div style={{ direction: 'ltr' }}>
                <div className="layer-header">
                    <div className="micic-mono">6:47 PM — SILENT BUILD</div>
                </div>
                <h2 className="micic-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    Code as Calligraphy
                </h2>
                <p className="micic-text">
                    The office empties. We stay. Lines become functions. Functions become features. Features become your vision. What you'll never see: the hours we give for free.
                </p>
                <div className="micic-mono" style={{ marginTop: '24px', opacity: 0.5 }}>12,847 lines of care</div>
            </div>

            <div className="code-poetry" style={{ direction: 'ltr' }}>
                <div><span className="code-function">function</span> create() {'{'}</div>
                <div style={{ paddingLeft: '20px' }} className="code-comment">// 3:47 AM — first spark</div>
                <div style={{ paddingLeft: '20px' }}><span className="code-function">let</span> understanding = ∞;</div>
                <br />
                <div style={{ paddingLeft: '20px' }}><span className="code-function">while</span>(!perfect) {'{'}</div>
                <div style={{ paddingLeft: '40px' }}>iterate();</div>
                <div style={{ paddingLeft: '40px' }}>refine();</div>
                <div style={{ paddingLeft: '40px' }}>fallInLoveAgain();</div>
                <div style={{ paddingLeft: '20px' }}>{'}'}</div>
                <br />
                <div style={{ paddingLeft: '20px' }}><span className="code-function">return</span> pearl;</div>
                <div>{'}'}</div>
            </div>
        </div>
    );
};

const Layer05 = () => {
    return (
        <div className="layer-box">
            <div>
                <div className="layer-header">
                    <div className="micic-mono">2:13 AM — WITCHING HOUR</div>
                </div>
                <h2 className="micic-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    The Night Guardians
                </h2>
                <p className="micic-text">
                    While you sleep, we protect. Every edge case hunted. Every vulnerability found. Every flaw eliminated. We break it at midnight so it's unbreakable at noon.
                </p>
            </div>

            <div className="shield-container">
                <svg width="200" height="250" viewBox="0 0 100 120">
                    <motion.polygon
                        points="50,10 90,30 90,80 50,110 10,80 10,30"
                        className="shield-polygon"
                        style={{ fill: 'transparent' }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    />
                    <motion.polygon
                        points="50,20 80,35 80,75 50,100 20,75 20,35"
                        className="shield-polygon"
                        style={{ stroke: 'var(--micic-line-accent)' }}
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 0.5 }}
                    />
                    <motion.polygon
                        points="50,30 70,40 70,70 50,90 30,70 30,40"
                        className="shield-polygon"
                        style={{ fill: 'var(--micic-fill-subtle)', stroke: 'none' }}
                    />
                    {/* Orbiting particles representing tests */}
                    <motion.circle cx="50" cy="50" r="2" fill="var(--micic-dot-emotion)"
                        animate={{ rotate: 360, originX: '50px', originY: '60px' }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.circle cx="30" cy="50" r="1.5" fill="var(--micic-line-base)"
                        animate={{ rotate: -360, originX: '50px', originY: '60px' }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                    />
                </svg>
            </div>
        </div>
    );
};

const Layer06 = () => {
    return (
        <div className="layer-box" style={{ direction: 'rtl', border: '0.5px solid var(--micic-line-accent)' }}>
            <div style={{ direction: 'ltr' }}>
                <div className="layer-header" style={{ borderBottomColor: 'var(--micic-line-accent)' }}>
                    <div className="micic-mono" style={{ color: 'var(--micic-line-accent)' }}>5:48 AM — DAWN</div>
                </div>
                <h2 className="micic-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    The Gift of Dawn
                </h2>
                <p className="micic-text">
                    Dawn breaks. Your pearl is ready. What started as an idea is now something precious. Something that will outlast us. We don't leave at launch. We stay to watch it gleam.
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', direction: 'ltr' }}>
                <motion.div
                    className="pearl-sphere"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                >
                    <motion.div
                        className="pearl-brand"
                        initial={{ opacity: 0, filter: 'blur(10px)' }}
                        whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 2, delay: 1 }}
                    >
                        KRIPO
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};


// --- Main Component ---

const HowWeWorkEmotional = ({ setCurrentPage }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothScroll = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });

    // Mouse Tracking for dynamic light
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const mouseOpacity = useSpring(0, { stiffness: 50 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            mouseOpacity.set(1);
        };
        const handleMouseLeave = () => mouseOpacity.set(0);

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    // Thread calculation
    const threadPathLength = useTransform(smoothScroll, [0, 1], [0, 1]);

    // Active layer calculation for depth gauge
    const [activeLayer, setActiveLayer] = useState(0);
    useEffect(() => {
        return smoothScroll.onChange((v) => {
            setActiveLayer(Math.min(5, Math.floor(v * 6)));
        });
    }, [smoothScroll]);

    return (
        <div className="micic-section" ref={containerRef}>

            {/* The Mouse Light */}
            <motion.div
                className="mouse-light"
                style={{
                    left: mouseX,
                    top: mouseY,
                    opacity: mouseOpacity
                }}
            />

            {/* The Golden Thread System */}
            <svg className="golden-thread-svg" preserveAspectRatio="none">
                <motion.path
                    d="M 200 100 Q 500 500, 200 1000 T 800 2000 T 200 3000 T 500 4000 T 200 5000"
                    fill="none"
                    stroke="var(--micic-line-accent)"
                    strokeWidth="0.5"
                    strokeDasharray="4 4"
                    style={{ pathLength: threadPathLength }}
                />
            </svg>

            {/* Depth Gauge */}
            <div className="layer-depth-gauge">
                {[0, 1, 2, 3, 4, 5].map(i => (
                    <div key={i} style={{ position: 'relative', height: '20%' }}>
                        <div className={`layer-marker ${activeLayer >= i ? 'active' : ''}`}>
                            <div className="layer-label">LAYER 0{i + 1}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Portal */}
            <section className="entry-portal">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                >
                    We don't count hours.<br />We collect moments.
                </motion.h1>
                <motion.div
                    className="micic-mono"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    2,847 HOURS OF OBSESSION. VISUALIZED.
                </motion.div>

                {/* Minimalist graph silhouette */}
                <div className="silhouette-container">
                    <svg width="100%" height="100%" viewBox="0 0 100 100">
                        <motion.path
                            d="M 10 90 L 30 70 L 50 80 L 70 40 L 90 20"
                            fill="none"
                            stroke="var(--micic-line-accent)"
                            strokeWidth="0.5"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 2, delay: 1.5 }}
                        />
                        <circle cx="90" cy="20" r="2" fill="var(--micic-dot-breakthrough)" />
                    </svg>
                </div>
            </section>

            {/* Layers */}
            <section className="micic-layer"><Layer01 scrollProgress={smoothScroll} /></section>
            <section className="micic-layer"><Layer02 scrollProgress={smoothScroll} /></section>
            <section className="micic-layer"><Layer03 /></section>
            <section className="micic-layer"><Layer04 /></section>
            <section className="micic-layer"><Layer05 /></section>
            <section className="micic-layer"><Layer06 /></section>

            {/* Cumulative CTA */}
            <section className="cumulative-section">
                <div className="micic-mono" style={{ marginBottom: '24px' }}>CUMULATIVE EMOTION METRIC</div>
                <div className="micic-h3" style={{ fontSize: '32px' }}>1,847 layers of care visualized</div>

                <motion.div
                    className="cumulative-value"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    Priceless.
                </motion.div>

                <div className="micic-text" style={{ maxWidth: '600px', fontStyle: 'italic' }}>
                    Because some things matter more than contracts. This is a confession of obsession. Visualized with surgical precision. Wrapped in human warmth.
                </div>

                <div className="cumulative-btn" onClick={() => setCurrentPage?.('contact')}>
                    Start the Journey
                </div>
            </section>

        </div>
    );
};

export default HowWeWorkEmotional;
