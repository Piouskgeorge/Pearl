import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import '../components/PortfolioGrid.css';

const projects = [
    {
        id: 1,
        client: "HealthTech Innovations",
        title: "HealthOS — Telemedicine Platform",
        description: "End-to-end telemedicine platform with AI-assisted diagnostics, real-time video, and EHR integration.",
        tags: "Mobile · AI · Healthcare",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80&fit=crop"
    },
    {
        id: 2,
        client: "Global Retail Group",
        title: "RetailIQ — Commerce Intelligence",
        description: "AI-driven personalization engine and inventory forecasting platform serving 2M+ monthly active users.",
        tags: "AI/ML · E-Commerce · Scale",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&fit=crop"
    },
    {
        id: 3,
        client: "Enterprise SaaS",
        title: "Kripio Synth Agents Platform",
        description: "Autonomous AI agent platform built for scale, handling complex workflows and data synthesis.",
        tags: "SaaS · AI Agents",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80&fit=crop"
    },
    {
        id: 4,
        client: "Logistics OS",
        title: "Supply Chain Intelligence OS",
        description: "Machine learning platform optimizing global supply chain routing and predictive maintenance.",
        tags: "Logistics · ML",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&fit=crop"
    },
    {
        id: 5,
        client: "EdTech OS",
        title: "EduTech Learning Platform",
        description: "Next-gen mobile learning environment with personalized AI tutoring and real-time analytics.",
        tags: "EdTech · Mobile",
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80&fit=crop"
    },
    {
        id: 6,
        client: "LegalTech OS",
        title: "LegalAI Document Engine",
        description: "NLP-powered contract analysis and generation tool reducing review times by 80%.",
        tags: "LegalTech · NLP",
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80&fit=crop"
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

const WorkPage = ({ setCurrentPage }) => {
    return (
        <motion.div
            style={{ paddingTop: '160px', paddingBottom: '120px', minHeight: '100vh' }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div style={{ padding: '0 40px', maxWidth: '1200px', margin: '0 auto', textAlign: 'center', marginBottom: '80px' }}>
                <motion.h1 variants={itemVariants} style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 500, letterSpacing: '-0.03em', margin: '0 0 24px 0', lineHeight: 1.1 }}>
                    Selected Work
                </motion.h1>
                <motion.p variants={itemVariants} style={{ fontSize: '18px', color: '#6B7280', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
                    A collection of enterprise platforms, intelligent systems, and premium mobile applications engineered for forward-thinking companies.
                </motion.p>
            </div>

            <div className="portfolio-grid-section" style={{ padding: '0 80px' }}>
                <div className="portfolio-two-col">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="project-card-container"
                            variants={itemVariants}
                            whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(0,0,0,0.08)" }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            style={{ border: '1px solid rgba(0,0,0,0.03)', backgroundColor: '#F9FAFB' }}
                        >
                            <div className="image-wrapper" style={{ overflow: 'hidden' }}>
                                <motion.img
                                    src={project.image}
                                    alt={project.title}
                                    className="project-dummy-img"
                                    style={{ objectFit: 'cover' }}
                                    whileHover={{ scale: 1.04 }}
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                />
                                <div className="card-arrow-btn">
                                    <ArrowUpRight size={20} color="#000000" />
                                </div>
                            </div>
                            <div className="card-info" style={{ padding: '32px' }}>
                                <span className="info-client" style={{ color: '#9CA3AF' }}>{project.client}</span>
                                <h3 className="info-title" style={{ marginTop: '8px', marginBottom: '12px', fontSize: '22px' }}>{project.title}</h3>
                                <p style={{ color: '#6B7280', fontSize: '15px', lineHeight: 1.6, marginBottom: '24px' }}>
                                    {project.description}
                                </p>
                                <div style={{ fontSize: '12px', fontWeight: 600, color: '#9CA3AF', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                                    {project.tags}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default WorkPage;
