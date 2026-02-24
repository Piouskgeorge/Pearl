import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // Use motion values for better performance
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Springs for the outer ring trailing effect
    const springX = useSpring(mouseX, { stiffness: 500, damping: 28 });
    const springY = useSpring(mouseY, { stiffness: 500, damping: 28 });

    useEffect(() => {
        const minDotSize = 8;
        const updateMousePosition = (e) => {
            // Small offset so the cursor dot is centered exactly on the mouse point
            mouseX.set(e.clientX - minDotSize / 2);
            mouseY.set(e.clientY - minDotSize / 2);
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        const handleElementHover = () => setIsHovered(true);
        const handleElementLeave = () => setIsHovered(false);

        window.addEventListener('mousemove', updateMousePosition);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        // Attach listeners to interactive elements
        const interactiveSelectors = 'a, button, [role="button"], input, textarea, select, .cursor-pointer';
        const interactiveElements = document.querySelectorAll(interactiveSelectors);

        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', handleElementHover);
            el.addEventListener('mouseleave', handleElementLeave);
        });

        // Mutation observer to attach listeners to dynamically added interactive elements
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.addedNodes.length) {
                    const newInteractives = document.querySelectorAll(interactiveSelectors);
                    newInteractives.forEach((el) => {
                        // Avoid attaching multiple times
                        el.removeEventListener('mouseenter', handleElementHover);
                        el.removeEventListener('mouseleave', handleElementLeave);
                        el.addEventListener('mouseenter', handleElementHover);
                        el.addEventListener('mouseleave', handleElementLeave);
                    });
                }
            });
        });

        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);

            interactiveElements.forEach((el) => {
                el.removeEventListener('mouseenter', handleElementHover);
                el.removeEventListener('mouseleave', handleElementLeave);
            });
            observer.disconnect();
        };
    }, [mouseX, mouseY, isVisible]);

    // If running on a touch device, or if mouse hasn't entered, don't show
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
        return null;
    }

    return (
        <div
            className="custom-cursor-container"
            style={{
                opacity: isVisible ? 1 : 0,
                pointerEvents: 'none',
                zIndex: 99999,
                position: 'fixed',
                top: 0,
                left: 0,
                transition: 'opacity 0.3s ease'
            }}
        >
            {/* Small Solid Inner Dot */}
            <motion.div
                style={{
                    x: mouseX,
                    y: mouseY,
                    position: 'fixed',
                    width: '8px',
                    height: '8px',
                    backgroundColor: isHovered ? 'transparent' : '#000000',
                    borderRadius: '50%',
                    zIndex: 100000,
                    pointerEvents: 'none',
                }}
            />

            {/* Trailing Outer Ring */}
            <motion.div
                animate={{
                    width: isHovered ? 64 : 32,
                    height: isHovered ? 64 : 32,
                    x: isHovered ? -28 : -12, // Offset to center the larger/smaller circle
                    y: isHovered ? -28 : -12,
                    backgroundColor: isHovered ? 'rgba(0,0,0,0.05)' : 'transparent',
                    borderColor: isHovered ? 'transparent' : 'rgba(0,0,0,0.2)',
                    mixBlendMode: isHovered ? 'difference' : 'normal',
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
                style={{
                    x: springX,
                    y: springY,
                    position: 'fixed',
                    border: '1px solid',
                    borderRadius: '50%',
                    zIndex: 99999,
                    pointerEvents: 'none',
                }}
            />
        </div>
    );
};

export default CustomCursor;
