import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './ServicesSection.css';

const services = [
    {
        id: 1,
        title: "Web Development",
        content: "Web applications that feel ten years ahead of your competition. Zero templates — every architecture decision made for your scale, your users, your ambition.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80&fit=crop",
        tag: "React · Node · Cloud"
    },
    {
        id: 2,
        title: "Mobile Development",
        content: "Apps your users come back to — not because they have to, but because the experience is that good. Engineered for every device, every user, every scenario.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80&fit=crop",
        tag: "iOS · Android · React Native"
    },
    {
        id: 3,
        title: "AI / ML Solutions",
        content: "Not a chatbot wrapper. Real AI infrastructure — custom models, autonomous agents, and decision systems that handle the work your team shouldn't have to.",
        image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80&fit=crop",
        tag: "LLMs · Automation · Data"
    },
    {
        id: 4,
        title: "UI / UX Design",
        content: "Design that makes people feel smart for choosing you. Every pixel earns its place. Every flow removes friction. Every detail builds trust before a word is read.",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80&fit=crop",
        tag: "Figma · Research · Systems"
    }
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const ServicesSection = ({ setCurrentPage }) => {
    return (
        <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="services-section"
        >
            <div className="services-grid">

                {/* Header Row */}
                <motion.div
                    className="grid-label"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <div style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '13px', color: '#6B7280', fontWeight: 600 }}>
                        Our Core Services
                    </div>
                </motion.div>

                <div className="grid-content header-content">
                    <motion.h1 className="headline-text" variants={itemVariants}>
                        Not every team can build what we build. We make what's technically excellent
                        <span className="text-gray"> feel emotionally inevitable — across every product, platform, and pixel.</span>
                    </motion.h1>

                    <div className="header-cta">
                        <motion.div
                            className="cta-pill"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setCurrentPage && setCurrentPage('services')}
                        >
                            <span>View Services</span>
                            <ArrowUpRight size={16} />
                        </motion.div>
                    </div>
                </div>

                {/* Services Row */}
                <div className="grid-label services-label-row">
                    <motion.div variants={itemVariants}>
                        Services
                    </motion.div>
                </div>

                <div className="grid-content services-list-container">
                    <div className="services-card-grid">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.id}
                                className="service-card"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                                whileHover={{ y: -8, boxShadow: "0 32px 64px rgba(0,0,0,0.10)" }}
                            >
                                <div className="service-card-image-wrapper" style={{ overflow: 'hidden' }}>
                                    <motion.img
                                        src={service.image}
                                        alt={service.title}
                                        className="service-card-image"
                                        whileHover={{ scale: 1.08 }}
                                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    />
                                </div>
                                <div className="service-card-content">
                                    <h3 className="service-card-title">{service.title}</h3>
                                    <p className="service-card-text">{service.content}</p>
                                    <div style={{ marginTop: '24px', fontSize: '12px', fontWeight: 600, color: '#9CA3AF', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                                        {service.tag}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </motion.section>
    );
};

export default ServicesSection;
