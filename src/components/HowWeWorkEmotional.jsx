import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import './HowWeWorkEmotional.css';

const TooltipStory = ({ active, title, text, x, y }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
        style={{
            position: 'absolute',
            left: x, top: y,
            background: '#FFFFFF',
            border: '1px solid var(--hwe-line)',
            borderRadius: '12px',
            padding: '20px',
            width: '260px',
            pointerEvents: 'none',
            zIndex: 100,
            boxShadow: '0 12px 32px rgba(0,0,0,0.08)'
        }}
    >
        <div className="hwe-mono" style={{ marginBottom: '8px', color: 'var(--hwe-text)' }}>{title}</div>
        <div className="hwe-text" style={{ fontSize: '14px' }}>{text}</div>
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

const Layer01 = ({ scrollProgress }) => {
    const dashes = Array.from({ length: 180 });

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
                    <div className="hwe-mono">3:47 AM</div>
                </div>

                <h2 className="hwe-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    Before We Build
                </h2>

                <p className="hwe-text" style={{ marginBottom: '40px' }}>
                    We read every word your market has ever said. Every review. Every complaint. Every untapped gap. We don't guess. We go deep — until the strategy writes itself.
                </p>

                <div className="data-dash-container">
                    {dashes.map((_, i) => (
                        <motion.div
                            key={i}
                            className={`data-dash ${Math.random() > 0.8 ? 'active' : ''}`}
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: Math.random() * 1 }}
                        />
                    ))}
                </div>
                <div className="hwe-mono" style={{ marginTop: '16px', opacity: 0.5 }}>247 data points. Zero assumptions.</div>
            </div>

            <div style={{ position: 'relative', height: '100%', minHeight: '300px' }}>
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <motion.path
                        d="M 0 50 Q 25 20, 50 50 T 100 50"
                        fill="none"
                        stroke="var(--hwe-line)"
                        strokeWidth="1"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                    />
                </svg>
                <HumanDot size={4} x="50%" y="50%" title="Core Insight" text="The moment we identified your market's underserved pain point." />
                <HumanDot size={3} x="25%" y="35%" title="Market Signal" text="Mapping 1,284 real customer touchpoints." />
            </div>
        </div>
    );
};

const Layer02 = ({ scrollProgress }) => {
    const rotateX = useTransform(scrollProgress, [0, 1], [60, 40]);
    const rotateZ = useTransform(scrollProgress, [0, 1], [-45, -30]);

    return (
        <div className="layer-box">
            <div>
                <div className="layer-header">
                    <div className="hwe-mono">5:23 AM</div>
                </div>
                <h2 className="hwe-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    Architecture First
                </h2>
                <p className="hwe-text">
                    Successful products start with a decision map, not a mood board. We architect your system's structure, user flows, and scalability plan before a single keyboard is touched.
                </p>
                <div style={{ marginTop: '40px' }}>
                    <div className="hwe-mono" style={{ marginBottom: '12px' }}>[ + ] Product Strategy • 6 Pillars</div>
                    <div className="hwe-mono" style={{ marginBottom: '12px' }}>[ + ] User Journeys • 9 Flows</div>
                    <div className="hwe-mono">[ + ] Risk Architecture • 23 Safeguards</div>
                </div>
            </div>

            <div className="architectural-layers">
                <motion.div style={{ rotateX, rotateZ, y: -40, zIndex: 4 }} className="arch-layer">
                    <svg width="100%" height="100%"><line x1="0" y1="0" x2="100%" y2="100%" stroke="var(--hwe-line)" strokeWidth="1" /></svg>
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
                    <div className="hwe-mono">10:22 AM</div>
                </div>
                <h2 className="hwe-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    Interface That Converts
                </h2>
                <p className="hwe-text">
                    Design isn't decoration. It's the difference between a user who stays and one who leaves. We craft interfaces that guide attention, build trust, and drive action.
                </p>
            </div>

            <div className="chromatic-grid">
                {['U', 'I', '-', 'U', 'X'].map((letter, i) => (
                    <div className="chromatic-cell" key={i}>
                        <motion.div
                            className="chromatic-fill"
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: [0, Math.random() * 0.4 + 0.2, Math.random() * 0.6 + 0.4] }}
                            transition={{ duration: 4, repeat: Infinity, repeatType: "mirror", delay: i * 0.2 }}
                        />
                        <span className="hwe-mono" style={{ position: 'relative', zIndex: 2, color: 'var(--hwe-text)' }}>{letter}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Layer04 = () => {
    return (
        <div className="layer-box">
            <div>
                <div className="layer-header">
                    <div className="hwe-mono">6:47 PM</div>
                </div>
                <h2 className="hwe-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    Code Without Shortcuts
                </h2>
                <p className="hwe-text">
                    Senior engineers. Clean architecture. Every function written to perform for years, not months. You'll never see the internals — but you'll feel the difference.
                </p>
                <div className="hwe-mono" style={{ marginTop: '24px', opacity: 0.5 }}>12,847 lines of engineered precision</div>
            </div>

            <div className="code-poetry">
                <div><span className="code-function">const</span> build = {'{'}</div>
                <div style={{ paddingLeft: '20px' }} className="code-comment">// Blueprint for success</div>
                <div style={{ paddingLeft: '20px' }}>mission: <span className="code-comment">"Products that outlast trends"</span>,</div>
                <br />
                <div style={{ paddingLeft: '20px' }}>plan: <span className="code-function">async</span> (client) =&gt; {'{'}</div>
                <div style={{ paddingLeft: '40px' }}><span className="code-function">await</span> understand(client.vision);</div>
                <div style={{ paddingLeft: '40px' }}><span className="code-function">await</span> architect(solution);</div>
                <div style={{ paddingLeft: '40px' }}><span className="code-function">await</span> build(precision);</div>
                <div style={{ paddingLeft: '40px' }}><span className="code-function">return</span> success;</div>
                <div style={{ paddingLeft: '20px' }}>{'}'}</div>
                <div>{'}'};</div>
            </div>
        </div>
    );
};

const Layer05 = () => {
    return (
        <div className="layer-box">
            <div>
                <div className="layer-header">
                    <div className="hwe-mono">2:13 AM</div>
                </div>
                <h2 className="hwe-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    The Stress Test
                </h2>
                <p className="hwe-text">
                    We attack our own work before your users do. Every edge case exposed. Every vulnerability sealed. Every failure simulated — so nothing fails at launch.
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
                        style={{ stroke: 'var(--hwe-text)', strokeWidth: '1px' }}
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 0.5 }}
                    />
                    <motion.polygon
                        points="50,30 70,40 70,70 50,90 30,70 30,40"
                        className="shield-polygon"
                        style={{ fill: 'var(--hwe-surface)', stroke: 'none' }}
                    />
                    <motion.circle cx="50" cy="50" r="2.5" fill="var(--hwe-text)"
                        animate={{ rotate: 360, originX: '50px', originY: '60px' }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.circle cx="30" cy="50" r="2" fill="var(--hwe-text-muted)"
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
        <div className="layer-box">
            <div>
                <div className="layer-header">
                    <div className="hwe-mono" style={{ color: 'var(--hwe-text)' }}>5:48 AM</div>
                </div>
                <h2 className="hwe-h2" style={{ marginBottom: '24px', fontSize: '32px' }}>
                    Go Live.
                </h2>
                <p className="hwe-text">
                    Your product goes live. Our commitment doesn't. We monitor, stabilize, and optimize through the critical weeks post-launch — because the most important phase begins the day you ship.
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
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
                        transition={{ duration: 2, delay: 0.5 }}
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

    const threadPathLength = useTransform(smoothScroll, [0, 1], [0, 1]);

    const [activeLayer, setActiveLayer] = useState(0);
    useEffect(() => {
        return smoothScroll.onChange((v) => {
            setActiveLayer(Math.min(5, Math.floor(v * 6.5)));
        });
    }, [smoothScroll]);

    return (
        <div className="hwe-section" ref={containerRef}>
            <motion.div
                className="mouse-light"
                style={{
                    left: mouseX,
                    top: mouseY,
                    opacity: mouseOpacity
                }}
            />

            <svg className="golden-thread-svg" preserveAspectRatio="none">
                <motion.path
                    d="M 200 100 Q 500 500, 200 1000 T 800 2000 T 200 3000 T 500 4000 T 200 5000"
                    fill="none"
                    stroke="var(--hwe-line)"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                    style={{ pathLength: threadPathLength }}
                />
            </svg>

            {[
                { label: 'STAGE 01', layer: <Layer01 scrollProgress={smoothScroll} /> },
                { label: 'STAGE 02', layer: <Layer02 scrollProgress={smoothScroll} /> },
                { label: 'STAGE 03', layer: <Layer03 /> },
                { label: 'STAGE 04', layer: <Layer04 /> },
                { label: 'STAGE 05', layer: <Layer05 /> },
                { label: 'STAGE 06', layer: <Layer06 /> },
            ].map(({ label, layer }, i) => (
                <section className="micic-layer" key={label}>
                    <motion.div
                        className="stage-label"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.5, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        <motion.span
                            className="stage-dot"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: 0.2 + i * 0.02 }}
                        />
                        {label}
                        <span className="stage-line" />
                    </motion.div>
                    <motion.div
                        style={{ width: '100%', maxWidth: '1040px' }}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        {layer}
                    </motion.div>
                </section>
            ))}

            <section className="cumulative-section">
                <div className="hwe-mono" style={{ marginBottom: '24px' }}>THE OUTCOME</div>

                <motion.div
                    className="cumulative-value"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    Delivered.
                </motion.div>

                <div className="hwe-text" style={{ maxWidth: '600px', fontSize: '18px' }}>
                    Not every agency shows you the work behind the work. We do. This is what it costs to build something worth building — and why our clients come back.
                </div>

                <div style={{ marginTop: '30px' }}>
                    <motion.button
                        className="hwe-btn"
                        onClick={() => setCurrentPage?.('contact')}
                        whileHover={{ scale: 1.04, y: -2 }}
                        whileTap={{ scale: 0.96 }}
                    >
                        Start Your Project →
                    </motion.button>
                </div>
            </section>

        </div>
    );
};

export default HowWeWorkEmotional;
