import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './ServicesSection.css';

const services = [
    {
        id: 1,
        title: "Web Development",
        content: "We build fast, scalable web platforms that turn visitors into customers. SaaS dashboards, e-commerce engines, enterprise portals — every product is engineered with clean architecture and zero templates. Your website isn't a brochure. It's your highest-performing sales channel.",
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&q=80&fit=crop",
        tag: "React / Next.js · Node.js & REST APIs · Cloud Deployment"
    },
    {
        id: 2,
        title: "App Development",
        content: "Native iOS and Android apps engineered for retention, not just downloads. We obsess over every interaction — from first tap to thousandth session. 60fps fluidity, offline-first architecture, and deep device integrations that make your app feel like it belongs on the home screen.",
        image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=1200&q=80&fit=crop",
        tag: "iOS & Android Native · React Native · App Store Launch"
    },
    {
        id: 3,
        title: "AI Agents",
        content: "Custom AI agents that eliminate bottlenecks, cut overheads, and unlock revenue streams you didn't know existed. Not chatbots. Autonomous systems that reason, act, and adapt — trained on your data, integrated into your workflow, and built to scale with your business.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80&fit=crop",
        tag: "LLM Agents & Pipelines · Workflow Automation · RAG & Knowledge Bases"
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
                        We've built things most teams said couldn't be done on that timeline.
                        <span className="text-gray"> Web apps, mobile products, AI integrations — we know what it takes, and we get it done.</span>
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
