import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const LanguageSelectorModal = () => {
    const { hasSelectedLanguage, changeLanguage } = useLanguage();

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (!hasSelectedLanguage) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [hasSelectedLanguage]);

    const languages = [
        { code: 'en', name: 'English', greeting: 'Welcome', flag: '🇬🇧' },
        { code: 'hi', name: 'हिन्दी', greeting: 'नमस्ते', flag: '🇮🇳' },
        { code: 'ta', name: 'தமிழ்', greeting: 'வணக்கம்', flag: '🇮🇳' }
    ];

    return (
        <AnimatePresence>
            {!hasSelectedLanguage && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 99999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0, 0, 0, 0.6)',
                        backdropFilter: 'blur(24px)',
                        WebkitBackdropFilter: 'blur(24px)',
                        padding: '20px'
                    }}
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 40, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.95, y: -20, opacity: 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderRadius: '32px',
                            padding: '60px 48px',
                            maxWidth: '800px',
                            width: '100%',
                            boxShadow: '0 40px 80px rgba(0, 0, 0, 0.15), inset 0 2px 0 rgba(255, 255, 255, 0.8)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            border: '1px solid rgba(255,255,255,0.4)',
                            textAlign: 'center'
                        }}
                    >
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                            style={{
                                width: '64px',
                                height: '64px',
                                borderRadius: '50%',
                                backgroundColor: '#F3F4F6',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '28px',
                                marginBottom: '24px'
                            }}
                        >
                            🌐
                        </motion.div>

                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
                            style={{
                                fontSize: 'clamp(28px, 4vw, 40px)',
                                fontWeight: 600,
                                color: '#111827',
                                marginBottom: '12px',
                                letterSpacing: '-0.02em',
                                fontFamily: '"Inter", sans-serif'
                            }}
                        >
                            Choose your language
                        </motion.h2>

                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
                            style={{
                                fontSize: '16px',
                                color: '#6B7280',
                                marginBottom: '48px',
                                maxWidth: '400px',
                                lineHeight: 1.5,
                                fontFamily: '"Inter", sans-serif'
                            }}
                        >
                            Select a language to experience Kripio Studio in your preferred way. You can always change this later.
                        </motion.p>

                        <div style={{
                            display: 'flex',
                            gap: '24px',
                            width: '100%',
                            justifyContent: 'center',
                            flexWrap: 'wrap'
                        }}>
                            {languages.map((lang, index) => (
                                <motion.div
                                    key={lang.code}
                                    initial={{ y: 30, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.6 + (index * 0.1), duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                    whileHover={{
                                        scale: 1.05,
                                        backgroundColor: '#FFFFFF',
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)'
                                    }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => changeLanguage(lang.code)}
                                    style={{
                                        flex: '1',
                                        minWidth: '160px',
                                        maxWidth: '220px',
                                        backgroundColor: '#F9FAFB',
                                        border: '1px solid #E5E7EB',
                                        borderRadius: '24px',
                                        padding: '32px 24px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        cursor: 'pointer',
                                        transition: 'border-color 0.3s ease, background-color 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#D1D5DB'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#E5E7EB'; }}
                                >
                                    <span style={{ fontSize: '32px', marginBottom: '16px', display: 'block' }}>
                                        {lang.flag}
                                    </span>
                                    <span style={{
                                        fontSize: '18px',
                                        fontWeight: 600,
                                        color: '#111827',
                                        marginBottom: '8px',
                                        fontFamily: '"Inter", sans-serif'
                                    }}>
                                        {lang.name}
                                    </span>
                                    <span style={{
                                        fontSize: '14px',
                                        color: '#6B7280',
                                        fontFamily: '"Inter", sans-serif'
                                    }}>
                                        {lang.greeting}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LanguageSelectorModal;
