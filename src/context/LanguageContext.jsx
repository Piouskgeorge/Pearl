import React, { createContext, useState, useEffect, useContext } from 'react';

const translations = {
    en: {
        nav_services: "Services",
        nav_about: "About",
        nav_process: "Process",
        nav_how_kripio_works: "How Kripio Works",
        nav_contact: "Contact",
        nav_start_project: "Start a Project",
        // Add more English translations here
    },
    ta: {
        nav_services: "சேவைகள்",
        nav_about: "பற்றி",
        nav_process: "செயல்முறை",
        nav_how_kripio_works: "கிரிபியோ எவ்வாறு செயல்படுகிறது",
        nav_contact: "தொடர்பு",
        nav_start_project: "ஒரு திட்டத்தை தொடங்கவும்",
        // Add more Tamil translations here
    },
    hi: {
        nav_services: "सेवाएं",
        nav_about: "हमारे बारे में",
        nav_process: "प्रक्रिया",
        nav_how_kripio_works: "क्रीपियो कैसे काम करता है",
        nav_contact: "संपर्क करें",
        nav_start_project: "एक प्रोजेक्ट शुरू करें",
        // Add more Hindi translations here
    }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');
    const [hasSelectedLanguage, setHasSelectedLanguage] = useState(() => {
        // Run synchronously on initial render if possible
        if (typeof window !== 'undefined') {
            return !!localStorage.getItem('userLang');
        }
        return false;
    });

    useEffect(() => {
        const savedLang = localStorage.getItem('userLang');
        const browserLang = navigator.language.substring(0, 2);

        if (savedLang && translations[savedLang]) {
            setLanguage(savedLang);
        } else if (translations[browserLang]) {
            setLanguage(browserLang);
        }
    }, []);

    const changeLanguage = (lang) => {
        if (translations[lang]) {
            setLanguage(lang);
            localStorage.setItem('userLang', lang);
            setHasSelectedLanguage(true);
            document.documentElement.lang = lang;
        }
    };

    const t = (key) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t, hasSelectedLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
