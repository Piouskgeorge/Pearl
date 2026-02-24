import React from 'react';
import { motion } from 'framer-motion';

const lines = [
    { text: "Great products don't just work.",  dim: true },
    { text: "They make people feel something.", dim: true },
    { text: "We build both.",                   dim: false },
];

const ManifestoSection = () => {
    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            style={{
                width: '100%',
                minHeight: '85vh',
                backgroundColor: '#000000',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '120px 40px',
                boxSizing: 'border-box',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Subtle radial glow */}
            <motion.div
                animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '700px',
                    height: '350px',
                    borderRadius: '50%',
                    background: 'radial-gradient(ellipse, rgba(255,255,255,0.05) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }}
            />

            {/* Horizontal rule */}
            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    width: '48px',
                    height: '1px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    marginBottom: '72px',
                    transformOrigin: 'left',
                    position: 'relative',
                    zIndex: 1,
                }}
            />

            {/* Manifesto lines */}
            <div
                style={{
                    maxWidth: '960px',
                    width: '100%',
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1,
                }}
            >
                {lines.map((line, i) => (
                    <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.9,
                            delay: i * 0.22,
                            ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                        style={{
                            fontSize: 'clamp(28px, 4.5vw, 68px)',
                            fontWeight: 500,
                            lineHeight: 1.2,
                            letterSpacing: '-0.03em',
                            color: line.dim ? 'rgba(255,255,255,0.25)' : '#FFFFFF',
                            fontFamily: '"Inter", sans-serif',
                            margin: '0 0 6px 0',
                        }}
                    >
                        {line.text}
                    </motion.p>
                ))}
            </div>

            {/* Bottom label */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                    marginTop: '80px',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.2)',
                    fontFamily: '"Inter", sans-serif',
                    position: 'relative',
                    zIndex: 1,
                }}
            >
                Kripio Studio — Enterprise · AI · Design · Craft
            </motion.div>
        </motion.section>
    );
};

export default ManifestoSection;
