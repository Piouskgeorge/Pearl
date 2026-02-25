import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const Kripio3DObject = () => {
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
    const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

    const rotateX = useTransform(springY, [0, 1], [30, -30]);
    const rotateY = useTransform(springX, [0, 1], [-30, 30]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            mouseX.set(Math.max(0, Math.min(1, x)));
            mouseY.set(Math.max(0, Math.min(1, y)));
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    const create3DTextShadow = () => {
        let shadow = '';
        const depth = 25;
        for (let i = 1; i <= depth; i++) {
            const color = `rgba(0, 0, 0, ${1 - i * 0.02})`;
            shadow += `${i}px ${i}px 0px ${color}${i === depth ? '' : ','}`;
        }
        shadow += `, ${depth + 10}px ${depth + 10}px 30px rgba(0,0,0,0.15)`;
        return shadow;
    };

    return (
        <div style={{ perspective: '1000px', display: 'inline-block' }}>
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            >
                <h1
                    style={{
                        fontSize: 'clamp(60px, 9vw, 130px)',
                        fontWeight: 900,
                        lineHeight: 1,
                        letterSpacing: '0.02em',
                        margin: 0,
                        fontFamily: '"Inter", sans-serif',
                        color: '#000000',
                        textShadow: create3DTextShadow(),
                        transform: 'translateZ(20px)',
                    }}
                >
                    KRIPIO
                </h1>
            </motion.div>
        </div>
    );
};

export default Kripio3DObject;
