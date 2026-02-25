import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Header = ({ setCurrentPage, currentPage }) => {
  const { language, changeLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const pagesRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (pagesRef.current && !pagesRef.current.contains(e.target)) {
        setPagesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const current = window.scrollY;
        const previous = lastScrollY.current;
        const delta = current - previous;

        setIsScrolled(current > 50);

        if (current < 10) {
          setIsVisible(true);
        } else if (delta > 6 && current > 80) {
          setIsVisible(false);
          setMenuOpen(false);
          setPagesOpen(false);
        } else if (delta < -6) {
          setIsVisible(true);
        }

        lastScrollY.current = current;
        ticking.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (id) => {
    setCurrentPage(id);
    setMenuOpen(false);
    setPagesOpen(false);
  };

  const navLinks = [
    { name: t('nav_services'), id: 'services' },
    { name: t('nav_about'), id: 'about' },
    { name: t('nav_process'), id: 'how-kripio-works' },
    { name: t('nav_contact'), id: 'contact' },
  ];

  const pagesMenu = [
    {
      label: 'Home',
      page: 'home',
      sections: ['Hero', 'Our Story', 'Manifesto', 'Services', 'Workflow', 'Team', 'Portfolio'],
    },
    {
      label: 'Services',
      page: 'services',
      sections: ['All Services', 'Team'],
    },
    {
      label: 'About',
      page: 'about',
      sections: ['Our Story', 'Team'],
    },
    {
      label: 'Process',
      page: 'how-kripio-works',
      sections: ['How We Build', 'Method', 'Stages'],
    },
    {
      label: 'Contact',
      page: 'contact',
      sections: ['Get in Touch', 'Start a Project'],
    },
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          width: '100%',
          padding: '24px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease',
          willChange: 'transform',
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.85)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(20px)' : 'none',
          borderBottom: isScrolled ? '1px solid #E5E5E7' : '1px solid transparent',
          boxSizing: 'border-box',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => navigate('home')}
          aria-label="Go to home page"
          style={{
            fontSize: '24px',
            fontWeight: 700,
            fontFamily: '"Inter", sans-serif',
            color: '#000000',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            padding: 0,
          }}
        >
          KRIPIO
        </button>

        {/* Desktop Nav */}
        <nav role="navigation" aria-label="Main navigation" className="desktop-nav" style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          {navLinks.map((item) => (
            <button
              key={item.id + item.name}
              onClick={() => navigate(item.id)}
              aria-current={currentPage === item.id ? 'page' : undefined}
              style={{
                fontSize: '15px',
                color: currentPage === item.id ? '#000000' : '#6B7280',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                background: 'none',
                border: 'none',
                borderBottom: currentPage === item.id ? '1.5px solid #000000' : '1.5px solid transparent',
                paddingBottom: '2px',
                fontFamily: '"Inter", sans-serif',
              }}
            >
              {item.name}
            </button>
          ))}

          {/* Pages Dropdown */}
          <div ref={pagesRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setPagesOpen(!pagesOpen)}
              aria-expanded={pagesOpen}
              style={{
                fontSize: '15px',
                color: pagesOpen ? '#000000' : '#6B7280',
                fontWeight: 500,
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                borderBottom: pagesOpen ? '1.5px solid #000000' : '1.5px solid transparent',
                paddingBottom: '2px',
                fontFamily: '"Inter", sans-serif',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              Pages
              <motion.svg
                animate={{ rotate: pagesOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </motion.svg>
            </button>

            <AnimatePresence>
              {pagesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 16px)',
                    right: '-20px',
                    width: '520px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '20px',
                    border: '1px solid #E5E5E7',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
                    padding: '24px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '8px',
                    zIndex: 1100,
                  }}
                >
                  {/* Header label */}
                  <div style={{
                    gridColumn: '1 / -1',
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#9CA3AF',
                    marginBottom: '8px',
                    fontFamily: '"Inter", sans-serif',
                  }}>
                    All Pages & Sections
                  </div>

                  {pagesMenu.map((pg) => (
                    <div
                      key={pg.page}
                      style={{
                        borderRadius: '12px',
                        padding: '16px',
                        backgroundColor: currentPage === pg.page ? '#F5F5F5' : '#FAFAFA',
                        border: currentPage === pg.page ? '1px solid #E5E5E7' : '1px solid transparent',
                        cursor: 'pointer',
                        transition: 'background 0.15s ease',
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F0F0F0'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = currentPage === pg.page ? '#F5F5F5' : '#FAFAFA'}
                    >
                      {/* Page title */}
                      <button
                        onClick={() => navigate(pg.page)}
                        style={{
                          display: 'block',
                          width: '100%',
                          textAlign: 'left',
                          fontSize: '14px',
                          fontWeight: 700,
                          color: '#111111',
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          fontFamily: '"Inter", sans-serif',
                          marginBottom: '10px',
                          padding: 0,
                        }}
                      >
                        {pg.label}
                      </button>
                      {/* Sections list */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {pg.sections.map((sec) => (
                          <button
                            key={sec}
                            onClick={() => navigate(pg.page)}
                            style={{
                              textAlign: 'left',
                              fontSize: '12px',
                              color: '#6B7280',
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              fontFamily: '"Inter", sans-serif',
                              fontWeight: 400,
                              padding: 0,
                              lineHeight: 1.6,
                            }}
                          >
                            → {sec}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Language Dropdown */}
          <select
            value={language}
            onChange={(e) => changeLanguage(e.target.value)}
            aria-label="Select language"
            style={{
              background: 'transparent',
              border: 'none',
              fontSize: '15px',
              fontWeight: 500,
              cursor: 'pointer',
              outline: 'none',
              color: '#000000',
              fontFamily: '"Inter", sans-serif'
            }}
          >
            <option value="en">🌐 English</option>
            <option value="ta">🌐 தமிழ்</option>
            <option value="hi">🌐 हिन्दी</option>
          </select>

          {/* Desktop CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('contact')}
            className="desktop-cta"
            style={{
              padding: '12px 28px',
              backgroundColor: '#000000',
              borderRadius: '99px',
              color: '#FFFFFF',
              fontWeight: 500,
              fontSize: '15px',
              cursor: 'pointer',
              border: 'none',
              fontFamily: '"Inter", sans-serif',
            }}
          >
            {t('nav_start_project')}
          </motion.button>

          {/* Hamburger Button — mobile only */}
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            style={{
              display: 'none',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '5px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              width: '44px',
              height: '44px',
            }}
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'block', width: '22px', height: '2px', backgroundColor: '#000000', borderRadius: '2px', transformOrigin: 'center' }}
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              style={{ display: 'block', width: '22px', height: '2px', backgroundColor: '#000000', borderRadius: '2px' }}
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'block', width: '22px', height: '2px', backgroundColor: '#000000', borderRadius: '2px', transformOrigin: 'center' }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#FFFFFF',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '8px',
              padding: '40px',
            }}
          >
            {navLinks.map((item, i) => (
              <motion.button
                key={item.id + item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                onClick={() => navigate(item.id)}
                style={{
                  fontSize: 'clamp(28px, 6vw, 48px)',
                  fontWeight: 500,
                  color: currentPage === item.id ? '#000000' : '#6B7280',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: '"Inter", sans-serif',
                  letterSpacing: '-0.02em',
                  padding: '12px 0',
                  width: '100%',
                  textAlign: 'center',
                }}
              >
                {item.name}
              </motion.button>
            ))}

            {/* Pages section in mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.06, duration: 0.4 }}
              style={{ width: '100%', borderTop: '1px solid #E5E5E7', paddingTop: '24px', marginTop: '8px' }}
            >
              <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#9CA3AF', textAlign: 'center', marginBottom: '16px', fontFamily: '"Inter", sans-serif' }}>All Pages</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
                {pagesMenu.map((pg) => (
                  <button
                    key={pg.page}
                    onClick={() => navigate(pg.page)}
                    style={{
                      fontSize: '15px',
                      fontWeight: 500,
                      color: currentPage === pg.page ? '#000000' : '#6B7280',
                      background: currentPage === pg.page ? '#F5F5F5' : 'transparent',
                      border: '1px solid #E5E5E7',
                      borderRadius: '99px',
                      padding: '8px 20px',
                      cursor: 'pointer',
                      fontFamily: '"Inter", sans-serif',
                    }}
                  >
                    {pg.label}
                  </button>
                ))}
              </div>
            </motion.div>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (navLinks.length + 1) * 0.06, duration: 0.4 }}
              onClick={() => navigate('contact')}
              style={{
                marginTop: '24px',
                padding: '16px 40px',
                backgroundColor: '#000000',
                color: '#FFFFFF',
                borderRadius: '99px',
                fontSize: '18px',
                fontWeight: 500,
                border: 'none',
                cursor: 'pointer',
                fontFamily: '"Inter", sans-serif',
              }}
            >
              {t('nav_start_project')}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;

