import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './PortfolioGrid.css';
import caseStudy1Img from '../images/case-studies/case_study_1.png';
import caseStudy2Img from '../images/case-studies/case_study_2.png';
import caseStudy3Img from '../images/case-studies/case_study_3.png';

const projects = [
    {
        id: 1,
        client: "Enterprise Process Optimization",
        title: "Smart Workflow Automation System",
        description: "We developed an intelligent automation environment that streamlined operations across multiple teams, eliminating manual coordination and significantly improving efficiency and accuracy.",
        tags: "AI · Automation · Integration",
        image: caseStudy1Img
    },
    {
        id: 2,
        client: "High-Performance Digital Infrastructure",
        title: "Scalable Web Platform Architecture",
        description: "A modern web ecosystem built for scalability, performance, and reliability, capable of supporting high user traffic while maintaining seamless experience.",
        tags: "Web · Performance · Cloud",
        image: caseStudy2Img
    },
    {
        id: 3,
        client: "Real-Time Decision Intelligence",
        title: "Business Intelligence & Analytics Suite",
        description: "An advanced analytics platform that converts complex business data into clear, actionable insights through interactive dashboards and predictive intelligence.",
        tags: "Analytics · Dashboard · AI",
        image: caseStudy3Img
    }
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
}

const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
}

const PortfolioGrid = () => {
    return (
        <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="portfolio-grid-section"
        >
            {/* Added a section title for context with scroll slide-in */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ maxWidth: '1000px', margin: '0 auto 64px auto', textAlign: 'center' }}
            >
                <h2 style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.05em', color: '#6B7280', textTransform: 'uppercase', marginBottom: '16px', fontFamily: '"Inter", sans-serif' }}>Featured Case Studies</h2>
                <h3 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 500, color: '#000000', margin: 0, fontFamily: '"Inter", sans-serif', letterSpacing: '-0.02em' }}>Work that drives ROI.</h3>
            </motion.div>

            <div className="portfolio-stack-container">
                {projects.map((project, index) => {
                    const stickyTop = 140 + (index * 32); // Creates the cascaded stacking offset

                    return (
                        <motion.div
                            key={project.id}
                            className="project-card-container"
                            variants={itemVariants}
                            // whileHover can stay for micro-interactions but sticky logic drives the macro feel
                            whileHover={{ y: -6 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            style={{
                                position: 'sticky',
                                top: `${stickyTop}px`,
                                zIndex: index + 1,
                                marginBottom: index === projects.length - 1 ? '0' : '120px', // large gap before stacking
                                border: '1px solid rgba(0,0,0,0.06)',
                                backgroundColor: '#FFFFFF',
                                borderRadius: '24px',
                                boxShadow: '0 -10px 40px rgba(0,0,0,0.04)', // reverse shadow for stacking
                                overflow: 'hidden'
                            }}
                        >
                            {/* Horizontal layout inside the card for premium feel */}
                            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch' }}>
                                {/* Info Side */}
                                <div className="card-info" style={{ flex: '1', padding: '64px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <span className="info-client" style={{ color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '12px', fontWeight: 600 }}>{project.client}</span>
                                    <h3 className="info-title" style={{ marginTop: '16px', marginBottom: '24px', fontSize: '32px', fontWeight: 500, letterSpacing: '-0.02em' }}>{project.title}</h3>
                                    <p style={{ color: '#6B7280', fontSize: '16px', lineHeight: 1.6, marginBottom: '40px', maxWidth: '400px' }}>
                                        {project.description}
                                    </p>
                                    <div style={{ fontSize: '13px', fontWeight: 500, color: '#000000', padding: '8px 16px', backgroundColor: '#F3F4F6', borderRadius: '99px', display: 'inline-block', alignSelf: 'flex-start' }}>
                                        {project.tags}
                                    </div>
                                </div>

                                {/* Image Side */}
                                <div className="image-wrapper" style={{ flex: '1.2', borderLeft: '1px solid rgba(0,0,0,0.04)', borderRadius: 0, overflow: 'hidden', position: 'relative' }}>
                                    <motion.img
                                        src={project.image}
                                        alt={`${project.title} — case study screenshot`}
                                        className="project-dummy-img"
                                        loading="lazy"
                                        decoding="async"
                                        style={{ objectFit: 'cover', objectPosition: 'center top', width: '100%', height: '100%', minHeight: '400px' }}
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    />
                                    <div className="card-arrow-btn" style={{ bottom: '32px', right: '32px', left: 'auto' }}>
                                        <ArrowUpRight size={20} color="#000000" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.section>
    );
};

export default PortfolioGrid;
