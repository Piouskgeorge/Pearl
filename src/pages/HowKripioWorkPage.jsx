import React from 'react';
import { motion } from 'framer-motion';
import HowWeWorkEmotional from '../components/HowWeWorkEmotional';

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const HowKripioWorkPage = ({ setCurrentPage }) => {
    return (
        <div style={{ backgroundColor: '#FFFFFF', width: '100%' }}>

            {/* Page Hero */}
            <motion.section
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}
                style={{
                    width: '100%',
                    minHeight: '60vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '160px 80px 80px 80px',
                    boxSizing: 'border-box',
                    backgroundColor: '#FFFFFF',
                }}
            >
                <div style={{ maxWidth: '1200px', width: '100%', margin: '0 auto' }}>

                    <motion.div
                        variants={itemVariants}
                        style={{
                            fontSize: '13px',
                            fontWeight: 600,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: '#9CA3AF',
                            marginBottom: '28px',
                            fontFamily: '"Inter", sans-serif',
                        }}
                    >
                        The Method
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        style={{
                            fontSize: 'clamp(40px, 6vw, 80px)',
                            fontWeight: 500,
                            lineHeight: 1.1,
                            letterSpacing: '-0.03em',
                            fontFamily: '"Inter", sans-serif',
                            color: '#000000',
                            margin: '0 0 28px 0',
                            maxWidth: '800px',
                        }}
                    >
                        How we build the product<br />
                        <span style={{ color: '#9CA3AF' }}>your market won't forget.</span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        style={{
                            fontSize: '18px',
                            color: '#6B7280',
                            maxWidth: '560px',
                            lineHeight: 1.65,
                            fontFamily: '"Inter", sans-serif',
                        }}
                    >
                        Six deliberate stages. Each one engineered to close the gap
                        between your idea and a product your market can't ignore.
                    </motion.p>

                </div>
            </motion.section>

            {/* The Emotional Memory Palace */}
            <HowWeWorkEmotional setCurrentPage={setCurrentPage} />

        </div>
    );
};

export default HowKripioWorkPage;
