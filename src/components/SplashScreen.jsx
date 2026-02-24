import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SplashScreen = ({ finishLoading }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Simple timer for the splash screen duration
        const timer = setTimeout(() => {
            finishLoading();
        }, 1800);
        return () => clearTimeout(timer);
    }, [finishLoading]);

    const word = "KRIPIO";
    const tagWords = ["Enterprise", "AI", "Design", "Craft"];
    const letterVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100vh',
                    backgroundColor: '#000000',
                    color: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 9999,
                    fontFamily: '"Inter", sans-serif'
                }}
            >
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: { transition: { staggerChildren: 0.08 } }
                    }}
                    style={{
                        display: 'flex',
                        fontSize: 'clamp(64px, 12vw, 180px)',
                        fontWeight: 900,
                        fontFamily: '"Arial Black", Impact, sans-serif',
                        letterSpacing: '-0.04em', // Very tight spacing like the image
                        transform: 'scaleX(1.15)', // Stretches the font to be wider and blockier
                        textTransform: 'uppercase'
                    }}
                >
                    {word.split("").map((char, index) => (
                        <motion.span key={index} variants={letterVariants}>
                            {char}
                        </motion.span>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        marginTop: '24px',
                        display: 'flex',
                        gap: '24px',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.18em',
                        color: 'rgba(255,255,255,0.25)',
                        textTransform: 'uppercase',
                        fontFamily: '"Inter", sans-serif',
                    }}
                >
                    {tagWords.map((w, i) => (
                        <motion.span
                            key={w}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.0 + i * 0.12, duration: 0.6 }}
                        >
                            {w}
                        </motion.span>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    style={{
                        position: 'absolute',
                        bottom: '40px',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                        color: '#6B7280'
                    }}
                >
                    STUDIO
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default SplashScreen;
