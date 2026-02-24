import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, useMotionValue } from 'framer-motion';
import './HowWeWorkCinematic.css';

// Custom Micro-Animation Components
const BrainScanSVG = ({ active }) => (
    <svg width="120" height="120" viewBox="0 0 100 100" style={{ filter: active ? 'drop-shadow(0 0 8px rgba(0,210,255,0.5))' : 'none' }}>
        <motion.path
            d="M30,70 Q20,50 30,30 Q50,10 70,30 Q80,50 70,70 Q50,90 30,70"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
        />
        <motion.path
            d="M30,30 L50,50 L70,30 M30,70 L50,50 L70,70 M20,50 L80,50"
            fill="none"
            stroke="#00d2ff"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={active ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
        />
        {[
            { cx: 30, cy: 30, d: 0 }, { cx: 70, cy: 30, d: 0.2 },
            { cx: 50, cy: 50, d: 0.4 }, { cx: 30, cy: 70, d: 0.6 },
            { cx: 70, cy: 70, d: 0.8 }, { cx: 20, cy: 50, d: 1 }, { cx: 80, cy: 50, d: 1.2 }
        ].map((node, i) => (
            <motion.circle
                key={i} cx={node.cx} cy={node.cy} r="3" fill="#fff"
                initial={{ opacity: 0, scale: 0 }}
                animate={active ? { opacity: 1, scale: [1, 1.5, 1], fill: ['#fff', '#00d2ff', '#fff'] } : {}}
                transition={{ duration: 1.5, repeat: Infinity, delay: node.d }}
            />
        ))}
    </svg>
);

const WireframeSVG = ({ active }) => (
    <svg width="120" height="120" viewBox="0 0 100 100">
        <motion.g
            initial={{ opacity: 0, rotateX: 60, rotateZ: -45 }}
            animate={active ? { opacity: 1, rotateX: [60, 50, 60], rotateZ: [-45, -35, -45] } : {}}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: 'center' }}
        >
            <rect x="20" y="20" width="60" height="60" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <motion.rect x="30" y="30" width="60" height="60" fill="none" stroke="#00d2ff" strokeWidth="2"
                initial={{ pathLength: 0 }} animate={active ? { pathLength: 1 } : {}} transition={{ duration: 2 }}
            />
            <motion.path d="M20,20 L30,30 M80,20 L90,30 M20,80 L30,90 M80,80 L90,90" stroke="#00d2ff" strokeWidth="1"
                initial={{ pathLength: 0 }} animate={active ? { pathLength: 1 } : {}} transition={{ duration: 1, delay: 1 }}
            />
        </motion.g>
    </svg>
);

const UIGridSVG = ({ active }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', width: '100px', height: '100px' }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <motion.div
                key={i}
                style={{
                    background: i === 4 ? 'linear-gradient(45deg, #00d2ff, #3a7bd5)' : 'rgba(255,255,255,0.05)',
                    borderRadius: '4px'
                }}
                initial={{ y: 20, opacity: 0, scale: 0.5 }}
                animate={active ? { y: 0, opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, type: "spring" }}
            />
        ))}
    </div>
);

const CodeRainServer = ({ active }) => {
    const [blinks, setBlinks] = useState([false, false, false]);
    useEffect(() => {
        if (!active) return;
        const interval = setInterval(() => {
            setBlinks([Math.random() > 0.5, Math.random() > 0.5, Math.random() > 0.5]);
        }, 500);
        return () => clearInterval(interval);
    }, [active]);

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {active && [10, 30, 70, 90].map((left, i) => (
                <motion.div key={i} className="code-rain-col" style={{ left: `${left}%` }}
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 150, opacity: [0, 1, 0] }}
                    transition={{ duration: 2 + Math.random(), repeat: Infinity, delay: Math.random() * 2, ease: "linear" }}
                >
                    {Math.random().toString(36).substring(2, 15)}
                </motion.div>
            ))}
            <div className="server-rack">
                {[0, 1, 2].map(i => (
                    <div className="server-unit" key={i}>
                        <div className={`server-blink ${blinks[i] ? 'active' : ''}`} />
                        <div style={{ flex: 1, height: '2px', background: 'rgba(255,255,255,0.1)' }} />
                    </div>
                ))}
            </div>
        </div>
    );
};

const SpeedometerSVG = ({ active }) => (
    <svg width="120" height="120" viewBox="0 0 100 100">
        <path d="M20,70 A40,40 0 1,1 80,70" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" strokeLinecap="round" />
        <motion.path d="M20,70 A40,40 0 1,1 80,70" fill="none" stroke="url(#speedGrad)" strokeWidth="6" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={active ? { pathLength: 0.9 } : {}} transition={{ duration: 2, ease: "easeOut" }}
        />
        <defs>
            <linearGradient id="speedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00d2ff" />
                <stop offset="100%" stopColor="#00ff00" />
            </linearGradient>
        </defs>
        <motion.g
            initial={{ rotate: -130 }}
            animate={active ? { rotate: 40 } : {}}
            transition={{ duration: 2, ease: "easeOut", type: "spring", bounce: 0.4 }}
            style={{ transformOrigin: '50% 60%' }}
        >
            <polygon points="48,60 52,60 50,20" fill="#fff" />
            <circle cx="50" cy="60" r="4" fill="#fff" />
        </motion.g>
    </svg>
);

const RocketSVG = ({ active }) => (
    <svg width="120" height="120" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
        <motion.g
            initial={{ y: 40, opacity: 0 }}
            animate={active ? { y: -10, opacity: 1 } : {}}
            transition={{ duration: 1.5, type: "spring" }}
        >
            <path d="M50,20 Q60,40 60,60 L40,60 Q40,40 50,20" fill="#fff" />
            <path d="M40,60 L35,70 L45,65 Z M60,60 L65,70 L55,65 Z" fill="#00d2ff" />
            <motion.path d="M45,60 L50,80 L55,60 Z" fill="#ff9900"
                animate={active ? { scaleY: [1, 1.5, 1], opacity: [0.8, 1, 0.8] } : {}}
                transition={{ duration: 0.2, repeat: Infinity }}
                style={{ transformOrigin: 'top' }}
            />
        </motion.g>
        {/* Shield */}
        <motion.path d="M30,30 Q50,10 70,30 L70,50 Q50,90 30,50 Z" fill="none" stroke="rgba(0,210,255,0.4)" strokeWidth="2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={active ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 1.5 }}
        />
    </svg>
);


const cinematicSteps = [
    { num: "01", title: "Research & Strategy", desc: "Mapping the neural pathways of your market. Real-time data synthesis ensures zero-guesswork foundations.", effort: "Data Synced", val: 85, align: "left", MicroHook: BrainScanSVG },
    { num: "02", title: "Planning & Architecture", desc: "Constructing the isometric blueprint. We engineer scalable node structures built to weather hyper-growth.", effort: "Nodes Connected", val: 92, align: "right", MicroHook: WireframeSVG },
    { num: "03", title: "UI/UX Design", desc: "Pixel-perfect grid assemblies. Cinematic aesthetics fused with frictionless logic, creating magnetic user retention.", effort: "Pixels Snapped", val: 100, align: "left", MicroHook: UIGridSVG },
    { num: "04", title: "Development", desc: "Senior terminal matrices. Modular code structures running flawlessly on heavily optimized server environments.", effort: "Code Deployed", val: 96, align: "right", MicroHook: CodeRainServer },
    { num: "05", title: "Testing & Optimization", desc: "Red-lining performance limits. Maximum output achieved through relentless QA netting and stress simulations.", effort: "Max Output", val: 99, align: "left", MicroHook: SpeedometerSVG },
    { num: "06", title: "Launch & Support", desc: "Ignition and atmospheric entry. Long-term shielded stability ensures your platform thrives in the wild.", effort: "Trajectory Locked", val: 100, align: "right", MicroHook: RocketSVG }
];

const CinematicCard = ({ step, index, updateAccumulation }) => {
    const cardRef = useRef(null);
    const inView = useInView(cardRef, { margin: "-25%", once: true });

    useEffect(() => {
        if (inView) {
            updateAccumulation((prev) => prev + step.val * 10); // Fake logic for counter
        }
    }, [inView]);

    const MicroHook = step.MicroHook;

    return (
        <div className="cine-step-row" ref={cardRef}>
            <motion.div
                className="cine-card"
                initial={{ opacity: 0, scale: 0.8, rotateX: 20, rotateY: step.align === 'left' ? -20 : 20, z: -200 }}
                animate={inView ? { opacity: 1, scale: 1, rotateX: 0, rotateY: 0, z: 0 } : {}}
                transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
            >
                <span className="cine-step-num">PHASE {step.num}</span>
                <h3>{step.title}</h3>

                <div className="cine-micro-container">
                    <MicroHook active={inView} />
                </div>

                <p>{step.desc}</p>

                <div className="cine-progress-wrapper">
                    <div className="cine-progress-label">
                        <span>{step.effort}</span>
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={inView ? { opacity: 1 } : {}}
                            transition={{ delay: 1 }}
                        >
                            {step.val}%
                        </motion.span>
                    </div>
                    <div className="cine-progress-track">
                        <motion.div
                            className="cine-progress-fill"
                            initial={{ scaleX: 0 }}
                            animate={inView ? { scaleX: step.val / 100 } : {}}
                            transition={{ duration: 2, ease: "circOut", delay: 0.5 }}
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const HowWeWorkCinematic = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothScroll = useSpring(scrollYProgress, { stiffness: 50, damping: 20, restDelta: 0.001 });

    // Day/Night Cycle Map
    const skyBackground = useTransform(smoothScroll,
        [0, 0.2, 0.6, 0.9, 1],
        [
            "linear-gradient(180deg, #1A2a6c 0%, #b21f1f 50%, #fdbb2d 100%)", // Sunrise
            "linear-gradient(180deg, #2980b9 0%, #6dd5fa 50%, #ffffff 100%)", // Day
            "linear-gradient(180deg, #0f2027 0%, #203a43 50%, #2c5364 100%)", // Sunset
            "linear-gradient(180deg, #020205 0%, #0a0a1a 50%, #111122 100%)", // Midnight
            "linear-gradient(180deg, #1A2a6c 0%, #b21f1f 50%, #fdbb2d 100%)"  // Sunrise (CTA)
        ]
    );

    const sunY = useTransform(smoothScroll, [0, 0.5, 0.9, 1], ['20%', '-20%', '120%', '20%']);
    const sunColor = useTransform(smoothScroll, [0, 0.5, 0.9, 1], ['#fdbb2d', '#ffffff', '#b21f1f', '#fdbb2d']);
    const windowOpacity = useTransform(smoothScroll, [0.4, 0.7, 0.9, 1], [0, 1, 1, 0]);
    const starsOpacity = useTransform(smoothScroll, [0.4, 0.7, 0.9, 1], [0, 1, 1, 0]);

    // Accumulation state
    const [totalEffort, setTotalEffort] = useState(0);

    // Mouse Parallax global tracking
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { innerWidth, innerHeight } = window;
            const x = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
            const y = (e.clientY / innerHeight - 0.5) * 2;
            mouseX.set(x);
            mouseY.set(y);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    // 3D Text Parallax
    const textX1 = useTransform(mouseX, [-1, 1], [-50, 50]);
    const textY1 = useTransform(mouseY, [-1, 1], [-20, 20]);
    const textX2 = useTransform(mouseX, [-1, 1], [50, -50]);

    // Magnetic Button logic
    const btnRef = useRef(null);
    const btnX = useMotionValue(0);
    const btnY = useMotionValue(0);
    const springBtnX = useSpring(btnX, { stiffness: 150, damping: 15 });
    const springBtnY = useSpring(btnY, { stiffness: 150, damping: 15 });

    const handleBtnMove = (e) => {
        if (!btnRef.current) return;
        const rect = btnRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        btnX.set((e.clientX - cx) * 0.3);
        btnY.set((e.clientY - cy) * 0.3);
    };
    const handleBtnLeave = () => {
        btnX.set(0); btnY.set(0);
    };

    return (
        <div className="cinematic-container" ref={containerRef}>

            {/* LAYER 1, 2, 3: Sky, Stars, Sun, City */}
            <div className="sky-layer">
                <motion.div className="sky-gradient" style={{ background: skyBackground }} />
                <motion.div className="stars-container" style={{ opacity: starsOpacity, y: textY1 }} />

                <motion.div
                    className="sun-moon"
                    style={{ top: sunY, background: sunColor, width: '100px', height: '100px' }}
                />

                <div className="city-silhouette" />
                <motion.div className="city-windows" style={{ opacity: windowOpacity }} />

                {/* LAYER 4: 3D Floating Words */}
                <div className="parallax-text-container">
                    <motion.div className="parallax-word" style={{ top: '20%', left: '5%', x: textX1, y: textY1 }}>QUALITY</motion.div>
                    <motion.div className="parallax-word" style={{ top: '50%', right: '5%', x: textX2, y: textY1 }}>OBSESSION</motion.div>
                    <motion.div className="parallax-word" style={{ top: '80%', left: '10%', x: textX1, y: useTransform(mouseY, [-1, 1], [40, -40]) }}>PERFECTION</motion.div>
                </div>
            </div>

            {/* CONTENT LAYER */}
            <div className="cine-content">

                <div className="cine-header-section">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        style={{ fontSize: '14px', letterSpacing: '0.2em', color: '#00d2ff', textTransform: 'uppercase', marginBottom: '20px' }}
                    >
                        The 24/7 Obsession Visualizer
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        Behind Your<br />Investment
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                    >
                        Scroll down to experience the relentless, non-stop dedication layered into every mastercraft platform we build. We literally work day and night.
                    </motion.p>
                </div>

                <div className="cine-timeline-wrapper">
                    <div className="cine-central-line-bg" />
                    <motion.div className="cine-central-line-glow" style={{ scaleY: smoothScroll }} />

                    {totalEffort > 0 && (
                        <motion.div
                            className="cine-accumulation"
                            style={{ top: useTransform(smoothScroll, [0, 1], ['0%', '100%']) }}
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        >
                            HOURS INVESTED: {totalEffort}+
                        </motion.div>
                    )}

                    {cinematicSteps.map((step, i) => (
                        <CinematicCard key={i} step={step} index={i} updateAccumulation={setTotalEffort} />
                    ))}
                </div>

                {/* CTA Section (Sunrise) */}
                <div className="cine-cta-section">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        style={{ fontSize: '64px', fontWeight: 800, marginBottom: '40px', textAlign: 'center' }}
                    >
                        A New Day.<br />A New Masterpiece.
                    </motion.h2>

                    <motion.button
                        ref={btnRef}
                        onMouseMove={handleBtnMove}
                        onMouseLeave={handleBtnLeave}
                        style={{ x: springBtnX, y: springBtnY }}
                        className="magnetic-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Start Your Project
                    </motion.button>
                </div>

            </div>
        </div>
    );
};

export default HowWeWorkCinematic;
