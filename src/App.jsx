import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Header from './components/Header';
import FooterSection from './components/FooterSection';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ServicesPage from './pages/ServicesPage';
import HowKripioWorkPage from './pages/HowKripioWorkPage';
import SplashScreen from './components/SplashScreen';
import LanguageSelectorModal from './components/LanguageSelectorModal';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(true);

  // Global Page Scroll Progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    if (currentPage === 'about') return <AboutPage setCurrentPage={setCurrentPage} />;
    if (currentPage === 'contact') return <ContactPage setCurrentPage={setCurrentPage} />;
    if (currentPage === 'services') return <ServicesPage setCurrentPage={setCurrentPage} />;
    if (currentPage === 'how-kripio-works') return <HowKripioWorkPage setCurrentPage={setCurrentPage} />;
    return <HomePage setCurrentPage={setCurrentPage} />;
  };

  return (
    <div className="App" style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {isLoading && <SplashScreen finishLoading={() => setIsLoading(false)} />}

      {!isLoading && (
        <>
          <LanguageSelectorModal />
          {/* Global Scroll Progress Bar — outside filter container so position:fixed works */}
          <motion.div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              height: '2px',
              backgroundColor: '#000000',
              opacity: 0.75,
              transformOrigin: '0%',
              scaleX,
              zIndex: 9999
            }}
          />

          {/* Header — outside filter container so position:fixed works */}
          <Header setCurrentPage={setCurrentPage} currentPage={currentPage} />

          {/* Page content fades/scales in — filter only applied here, no fixed children inside */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
            style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
          >
            <main style={{ flexGrow: 1 }}>
              {renderPage()}
            </main>
            <FooterSection setCurrentPage={setCurrentPage} />
          </motion.div>

          <Chatbot />
        </>
      )}
    </div>
  );
}

export default App;
