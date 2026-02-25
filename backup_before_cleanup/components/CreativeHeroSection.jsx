import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const CreativeHeroSection = ({ setCurrentPage }) => {
    const containerRef = useRef(null);

    // Mouse tracking values
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    // Smooth springs for fluid 3D movement
    const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
    const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

    // Map mouse position to 3D rotation (tilt)
    // Mouse at left (0) -> rotateY(-25deg)
    // Mouse at top (0) -> rotateX(25deg)
    const rotateX = useTransform(springY, [0, 1], [30, -30]);
    const rotateY = useTransform(springX, [0, 1], [-30, 30]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!containerRef.current) return;

            const { left, top, width, height } = containerRef.current.getBoundingClientRect();

            // Calculate normalized mouse position (0 to 1) relative to container
            const x = (e.clientX - left) / width;
            const y = (e.clientY - top) / height;

            // Ensure values stay between 0 and 1
            mouseX.set(Math.max(0, Math.min(1, x)));
            mouseY.set(Math.max(0, Math.min(1, y)));
        };

        const handleMouseLeave = () => {
            // Reset to center
            mouseX.set(0.5);
            mouseY.set(0.5);
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener('mousemove', handleMouseMove);
            container.addEventListener('mouseleave', handleMouseLeave);
        }

        return () => {
            if (container) {
                container.removeEventListener('mousemove', handleMouseMove);
                container.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, [mouseX, mouseY]);

    // CSS Text Shadow to create a physical depth effect
    // We layer multiple shadows increasingly farther away and slightly darker
    const create3DTextShadow = () => {
        let shadow = '';
        const depth = 40; // How deep the 3D block is
        for (let i = 1; i <= depth; i++) {
            // Fade out the shadow slightly as it gets deeper, or keep it solid black
            const color = `rgba(0, 0, 0, ${1 - i * 0.005})`;
            shadow += `${i}px ${i}px 0px ${color}${i === depth ? '' : ','}`;
        }
        // Add a soft drop shadow at the very end
        shadow += `, ${depth + 10}px ${depth + 10}px 30px rgba(0,0,0,0.3)`;
        return shadow;
    };

    return (
        <section
            ref={containerRef}
            className="creative-hero"
            style={{
                width: '100%',
                height: '100vh', // Fixed height to keep it locked in viewport
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                boxSizing: 'border-box',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'none',
                perspective: '1200px' // Crucial for 3D effect
            }}
        >
            {/* Interactive 3D Text Container */}
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            >
                <h1
                    style={{
                        fontSize: 'clamp(80px, 15vw, 250px)',
                        fontWeight: 900,
                        lineHeight: 1,
                        letterSpacing: '0.02em',
                        margin: 0,
                        fontFamily: '"Inter", sans-serif',
                        color: '#000000',
                        textShadow: create3DTextShadow(),
                        // Ensure the text itself renders nicely
                        WebkitFontSmoothing: 'antialiased',
                        MozOsxFontSmoothing: 'grayscale',
                        // Slight translation to push text "forward" in 3D space
                        transform: 'translateZ(50px)'
                    }}
                >
                    KRIPIO
                </h1>
            </motion.div>

            {/* Very minimal subtitle or instruction */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                style={{
                    position: 'absolute',
                    bottom: '40px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#A0A0A0'
                }}
            >
                Intelligent Enterprise Systems
            </motion.div>
        </section>
    );
};

export default CreativeHeroSection;
