import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import img1 from '../images2/1.avif';
import img2 from '../images2/2.jpg';
import img3 from '../images2/3.png';
import img4 from '../images2/4.webp';
import img5 from '../images2/5.jpg';
import img6 from '../images2/6.jpg';
import img7 from '../images2/7.jpg';

const images = [
    { src: img1, objectPosition: 'center 5%' }, // Rubin
    { src: img2, objectPosition: 'center 5%' }, // Pious George
    { src: img3, objectPosition: 'center 25%' }, // Krishna / Swiggy
    { src: img4, objectPosition: 'center 15%' }, // Group Kavin
    { src: img5, objectPosition: 'center 15%' },
    { src: img6, objectPosition: 'center 15%' },
    { src: img7, objectPosition: 'center 15%' }
];

const PixelCarouselSection = ({ setCurrentPage }) => {
    const containerRef = useRef(null);
    const itemsRef = useRef([]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let animationFrameId;

        const updateTransforms = () => {
            const parentWidth = container.clientWidth;
            const scrollLeft = container.scrollLeft;
            const centerPos = scrollLeft + parentWidth / 2;

            itemsRef.current.forEach((item) => {
                if (!item) return;
                const itemCenter = item.offsetLeft + item.offsetWidth / 2;
                const distance = itemCenter - centerPos;

                // Ratio of distance to half the container width
                // 0 at center, 1 at right edge, -1 at left edge
                let ratio = distance / (parentWidth / 2);

                // Clamp ratio between -2 and 2 so it doesn't spin wildly
                ratio = Math.max(-2, Math.min(2, ratio));

                // The image shows left items facing right (rotateY > 0)
                // Right items facing left (rotateY < 0)
                const rotateY = -ratio * 35; // Adjust the multiplier to match the curve

                // Items further from center should be pushed back and slightly down if mimicking a cylinder,
                // but image just shows them pushed back
                const translateZ = Math.abs(ratio) * -150;
                const scale = 1 - Math.abs(ratio) * 0.1;

                item.style.transform = `perspective(1200px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
            });

            animationFrameId = requestAnimationFrame(updateTransforms);
        };

        updateTransforms();

        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    return (
        <section
            className="hero-section"
            style={{
                width: '100%',
                minHeight: '100vh',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: '160px',
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            {/* Text Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ textAlign: 'center', maxWidth: '800px', padding: '0 24px', zIndex: 10 }}
            >
                <h1 style={{
                    fontSize: 'clamp(56px, 8vw, 96px)',
                    fontWeight: 700,
                    color: '#111111',
                    letterSpacing: '-0.04em',
                    margin: '0 0 24px 0',
                    lineHeight: 1
                }}>
                    Inspired Us to Build Kripio
                </h1>

                <p style={{
                    fontSize: '18px',
                    color: '#666666',
                    lineHeight: 1.6,
                    margin: '0 auto 40px auto',
                    maxWidth: '600px',
                    fontWeight: 400
                }}>
                    Great companies start with vision and the courage to solve real problems. That same belief inspired us to build Kripio — creating smart digital solutions that help businesses grow and move forward with confidence.
                </p>

                {/* Button */}
                <motion.button
                    onClick={() => setCurrentPage('contact')}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        backgroundColor: '#F5F5F5',
                        padding: '8px 24px 8px 8px',
                        borderRadius: '99px',
                        border: '1px solid #EAEAEA',
                        cursor: 'pointer'
                    }}
                >
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: '#FF3B30',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginRight: '12px'
                    }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14"></path>
                            <path d="m12 5 7 7-7 7"></path>
                        </svg>
                    </div>
                    <span style={{ fontSize: '15px', fontWeight: 600, color: '#111111' }}>
                        Start a project
                    </span>
                </motion.button>
            </motion.div>

            {/* 3D Scrollable Gallery */}
            <div
                style={{
                    width: '100%',
                    marginTop: '60px',
                    position: 'relative',
                    paddingBottom: '80px',
                    display: 'flex',
                    justifyContent: 'center'
                }}
            >
                <div
                    ref={containerRef}
                    style={{
                        display: 'flex',
                        gap: '24px',
                        padding: '40px calc(50vw - 160px)', // Centers the first/last 320px wide items
                        overflowX: 'auto',
                        scrollSnapType: 'x mandatory',
                        scrollbarWidth: 'none', // Firefox
                        msOverflowStyle: 'none',  // IE/Edge
                        width: '100%',
                        cursor: 'grab'
                    }}
                    className="hide-scroll"
                >
                    {images.map((item, i) => (
                        <div
                            key={i}
                            ref={el => itemsRef.current[i] = el}
                            style={{
                                flexShrink: 0,
                                width: '320px',
                                height: '420px',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                scrollSnapAlign: 'center',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                transformOrigin: 'center center',
                                willChange: 'transform'
                            }}
                        >
                            <img
                                src={item.src}
                                alt={`Kripio inspiration — leader ${i + 1}`}
                                loading="lazy"
                                decoding="async"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    objectPosition: item.objectPosition
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Hide scrollbar for Chrome/Safari via inline style block */}
            <style>{`
        .hide-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </section>
    );
};

export default PixelCarouselSection;
