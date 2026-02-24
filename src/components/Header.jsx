import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header = ({ setCurrentPage, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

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

  const navLinks = [
    { name: 'Work', id: 'work' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Process', id: 'home' },
    { name: 'How Kripio Works', id: 'how-kripio-works' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        width: '100%',
        padding: '32px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        /* ---- hide/show via CSS transform ---- */
        transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease',
        willChange: 'transform',
        /* ---- frosted glass ---- */
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(20px)' : 'none',
        borderBottom: isScrolled ? '1px solid #E5E5E7' : '1px solid transparent',
        boxSizing: 'border-box',
      }}
    >
      {/* Logo */}
      <div
        onClick={() => setCurrentPage('home')}
        style={{
          fontSize: '24px',
          fontWeight: 700,
          fontFamily: '"Inter", sans-serif',
          color: '#000000',
          letterSpacing: '0.05em',
          cursor: 'pointer'
        }}
      >
        KRIPIO
      </div>

      {/* Nav */}
      <div className="nav-menu" style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
        {navLinks.map((item) => (
          <div
            key={item.name}
            onClick={() => setCurrentPage(item.id)}
            style={{
              fontSize: '15px',
              color: currentPage === item.id ? '#000000' : '#6B7280',
              textDecoration: 'none',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'color 0.2s ease',
            }}
          >
            {item.name}
          </div>
        ))}
      </div>

      {/* Primary CTA */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setCurrentPage('contact')}
        style={{
          padding: '12px 28px',
          backgroundColor: '#000000',
          borderRadius: '99px',
          color: '#FFFFFF',
          fontWeight: 500,
          fontSize: '15px',
          cursor: 'pointer'
        }}
      >
        Start a Project
      </motion.div>
    </header>
  );
};

export default Header;
