import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
}

const headlineLine1 = "We build what".split(" ");
const headlineLine2 = "others only promise.".split(" ");

const HeroSection = ({ setCurrentPage }) => {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="hero-section"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '160px 40px 80px 40px',
        backgroundColor: '#FFFFFF',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Ambient Animation */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'absolute',
          top: '20%',
          left: '15%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          backgroundColor: 'rgba(0,0,0,0.03)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '15%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          backgroundColor: 'rgba(0,0,0,0.02)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />


      <div style={{ maxWidth: '1200px', width: '100%', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Tagline */}
        <motion.div
          variants={itemVariants}
          style={{
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            marginBottom: '32px',
            color: '#6B7280',
            fontFamily: '"Inter", sans-serif',
          }}
        >
          AI · Web · Mobile · Design
        </motion.div>

        {/* Main Headline */}
        <h1
          style={{
            fontSize: 'clamp(40px, 6vw, 80px)',
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            margin: '0 0 32px 0',
            fontFamily: '"Inter", sans-serif',
            color: '#000000'
          }}
        >
          <div style={{ display: 'block' }}>
            {headlineLine1.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                viewport={{ once: true }}
                style={{ display: 'inline-block', marginRight: '0.25em' }}
              >
                {word}
              </motion.span>
            ))}
          </div>
          <div style={{ display: 'block', color: '#9CA3AF' }}>
            {headlineLine2.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (headlineLine1.length + i) * 0.06 }}
                viewport={{ once: true }}
                style={{ display: 'inline-block', marginRight: '0.25em' }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </h1>

        <motion.p
          variants={itemVariants}
          style={{
            fontSize: '18px',
            color: '#6B7280',
            maxWidth: '480px',
            lineHeight: 1.6,
            marginBottom: '48px',
            fontFamily: '"Inter", sans-serif',
          }}
        >
          The world rewards precision. We embed with your team, strip away the unnecessary, and engineer products your users can't imagine living without.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <motion.div
            onClick={() => setCurrentPage('contact')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '16px 32px',
              backgroundColor: '#000000',
              color: '#FFFFFF',
              borderRadius: '99px',
              fontSize: '16px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            Start a Project →
          </motion.div>

          <motion.div
            onClick={() => setCurrentPage('work')}
            whileHover={{ scale: 1.04, y: -2, backgroundColor: 'rgba(0,0,0,0.05)' }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '16px 32px',
              backgroundColor: 'transparent',
              color: '#000000',
              borderRadius: '99px',
              fontSize: '16px',
              fontWeight: 500,
              cursor: 'pointer'
            }}
          >
            View Our Work
          </motion.div>
        </motion.div>

      </div>

      {/* Bottom badge */}
      <motion.div
        variants={itemVariants}
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '40px',
          padding: '8px 16px',
          backgroundColor: '#FFFFFF',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          border: '1px solid #E5E5E7',
          fontSize: '12px',
          fontWeight: 600,
          color: '#000000',
        }}
      >
        Kripio Studio™ — Made to Matter
      </motion.div>

    </motion.section>
  );
};

export default HeroSection;
