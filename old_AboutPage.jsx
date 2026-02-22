import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Users, Code } from 'lucide-react';

const values = [
    { icon: <Code size={24} />, title: "Craft", description: "Meticulous attention to every line of code. We build scalable systems designed to last." },
    { icon: <Target size={24} />, title: "Precision", description: "Data-driven decisions and pixel-perfect execution across every touchpoint." },
    { icon: <Users size={24} />, title: "Partnership", description: "We don't work for you, we work with you. Embedding deeply into your domain." },
    { icon: <Zap size={24} />, title: "Innovation", description: "Leveraging cutting-edge AI and architecture to keep you ahead of the curve." }
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const AboutPage = ({ setCurrentPage }) => {
    return (
        <motion.div
            style={{ paddingTop: '160px', paddingBottom: '120px', minHeight: '100vh', backgroundColor: '#FFFFFF' }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 40px', textAlign: 'center' }}>
                <motion.div variants={itemVariants} style={{ fontSize: '13px', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px' }}>
                    About Us
                </motion.div>
                <motion.h1 variants={itemVariants} style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 500, letterSpacing: '-0.03em', margin: '0 0 40px 0', lineHeight: 1.1 }}>
                    We are Kripio.
                </motion.h1>
                <motion.p variants={itemVariants} style={{ fontSize: '20px', color: '#6B7280', lineHeight: 1.6, marginBottom: '80px' }}>
                    A strategic technology partner for companies building at the edge of what's possible ΓÇö where AI, design, and engineering meet without compromise.
                </motion.p>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '120px' }}>
                {values.map((v, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(0,0,0,0.08)" }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        style={{ padding: '40px', backgroundColor: '#F9FAFB', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.03)' }}
                    >
                        <div style={{ marginBottom: '24px', color: '#000000' }}>{v.icon}</div>
                        <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#000000', marginBottom: '16px' }}>{v.title}</h3>
                        <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: 1.6 }}>{v.description}</p>
                    </motion.div>
                ))}
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 40px', textAlign: 'center' }}>
                <motion.h2 variants={itemVariants} style={{ fontSize: '32px', fontWeight: 500, color: '#000000', marginBottom: '24px', letterSpacing: '-0.02em' }}>
                    A team of senior engineers, AI researchers, and design thinkers ΓÇö united by a single standard: excellence.
                </motion.h2>

                <motion.div variants={itemVariants} style={{ marginTop: '64px' }}>
                    <motion.button
                        onClick={() => setCurrentPage('contact')}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{ padding: '16px 32px', backgroundColor: '#000000', color: '#FFFFFF', borderRadius: '99px', fontSize: '16px', fontWeight: 500, cursor: 'pointer', border: 'none' }}
                    >
                        Work with us ΓåÆ
                    </motion.button>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default AboutPage;
