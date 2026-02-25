import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const inputStyle = {
    width: '100%',
    padding: '16px',
    borderRadius: '8px',
    border: '1px solid #E5E5E7',
    backgroundColor: '#FAFAFA',
    fontFamily: '"Inter", sans-serif',
    fontSize: '15px',
    color: '#000000',
    outline: 'none',
    boxSizing: 'border-box'
};

const ContactPage = ({ setCurrentPage }) => {
    return (
        <motion.div
            style={{ paddingTop: '160px', paddingBottom: '120px', minHeight: '100vh', backgroundColor: '#FFFFFF' }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px', display: 'flex', flexWrap: 'wrap', gap: '80px' }}>

                {/* Left Side: Form */}
                <div style={{ flex: '1 1 500px' }}>
                    <motion.div variants={itemVariants} style={{ fontSize: '13px', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px' }}>
                        Contact Us
                    </motion.div>
                    <motion.h1 variants={itemVariants} style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 500, letterSpacing: '-0.03em', margin: '0 0 24px 0', lineHeight: 1.1 }}>
                        Start a conversation.
                    </motion.h1>
                    <motion.p variants={itemVariants} style={{ fontSize: '18px', color: '#6B7280', lineHeight: 1.6, marginBottom: '64px' }}>
                        Tell us about your project. We'll respond within 24 hours.
                    </motion.p>

                    <motion.form variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} onSubmit={(e) => e.preventDefault()}>
                        <div style={{ display: 'flex', gap: '24px' }}>
                            <input type="text" placeholder="Name" style={inputStyle} />
                            <input type="text" placeholder="Company" style={inputStyle} />
                        </div>
                        <input type="email" placeholder="Email" style={inputStyle} />
                        <select style={{ ...inputStyle, appearance: 'none', color: '#6B7280' }}>
                            <option>Web Development</option>
                            <option>App Development</option>
                            <option>AI Agents</option>
                        
                        </select>
                        <textarea placeholder="Message" rows={6} style={{ ...inputStyle, resize: 'vertical' }}></textarea>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                padding: '16px 32px',
                                backgroundColor: '#000000',
                                color: '#FFFFFF',
                                borderRadius: '99px',
                                fontSize: '16px',
                                fontWeight: 500,
                                cursor: 'pointer',
                                alignSelf: 'flex-start',
                                marginTop: '16px',
                                border: 'none'
                            }}
                        >
                            Send Message →
                        </motion.button>
                    </motion.form>
                </div>

                {/* Right Side: Info */}
                <div style={{ flex: '1 1 300px', paddingTop: '140px' }}>
                    <motion.div
                        variants={itemVariants}
                        style={{ padding: '48px', backgroundColor: '#F9FAFB', borderRadius: '24px', border: '1px solid rgba(0,0,0,0.03)' }}
                    >
                        <div style={{ marginBottom: '40px' }}>
                            <div style={{ fontSize: '13px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px', fontWeight: 600 }}>Email</div>
                            <a href="mailto:hello@kripio.com" style={{ fontSize: '20px', color: '#000000', fontWeight: 500, textDecoration: 'none' }}>hello@kripio.com</a>
                        </div>
                        <div style={{ marginBottom: '40px' }}>
                            <div style={{ fontSize: '13px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px', fontWeight: 600 }}>Response Time</div>
                            <div style={{ fontSize: '20px', color: '#000000', fontWeight: 500 }}>Within 24 hours</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '13px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px', fontWeight: 600 }}>Availability</div>
                            <div style={{ fontSize: '20px', color: '#000000', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ width: '8px', height: '8px', backgroundColor: '#10B981', borderRadius: '50%' }}></span>
                                Currently accepting new projects
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </motion.div>
    );
};

export default ContactPage;
