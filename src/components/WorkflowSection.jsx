import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './WorkflowSection.css';

const steps = [
    {
        id: "01",
        title: "Requirement Analysis",
        description: "We map your goals, technical constraints, and success metrics before a single line of code is written. Clarity first."
    },
    {
        id: "02",
        title: "Planning & Strategy",
        description: "Architecture decisions, sprint structure, and risk assessment locked in upfront — so nothing surprises you mid-build."
    },
    {
        id: "03",
        title: "Design & Prototyping",
        description: "High-fidelity prototypes validated with real user testing. You see it, feel it, and approve it before development starts."
    },
    {
        id: "04",
        title: "Development",
        description: "Clean, documented, peer-reviewed code. We don't cut corners. Every PR is reviewed. Every module is built to last."
    },
    {
        id: "05",
        title: "Testing & Optimization",
        description: "Automated test suites, manual QA, performance auditing, and edge case coverage. We ship when it's ready — not before."
    },
    {
        id: "06",
        title: "Deployment & Support",
        description: "Zero-downtime releases, infrastructure monitoring, and a dedicated 30-day post-launch support window. Always."
    }
];

const containerVariants = {
    hidden: {},
    visible: {}
};

const WorkflowSection = () => {
    return (
        <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="workflow-section-v2"
        >
            <div className="workflow-container-v2">

                {/* Left Column (Sticky Header) */}
                <div className="workflow-left">
                    <div className="workflow-sticky-content">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="workflow-label-v2"
                        >
                            Our Process
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="workflow-title-v2"
                        >
                            How we deliver without compromise
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="workflow-subtitle-v2"
                        >
                            Six disciplined stages. Zero shortcuts. Every project.
                        </motion.p>
                    </div>
                </div>

                {/* Right Column (Sticky Stacked Cards) */}
                <div className="workflow-right">
                    <div className="cards-stack-container">
                        {steps.map((step, index) => {
                            // Calculate padding and sticky top based on index 
                            // to create a nice cascading stack effect
                            const stickyTop = 180 + (index * 24);

                            return (
                                <motion.div
                                    key={step.id}
                                    className="workflow-step-card-v2"
                                    initial={{ opacity: 0, y: 100 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-10%" }}
                                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                                    style={{
                                        position: 'sticky',
                                        top: `${stickyTop}px`,
                                        zIndex: index,
                                        marginBottom: index === steps.length - 1 ? '0' : '80px', // Spacing between cards before they stack
                                        boxShadow: '0 -10px 40px rgba(0,0,0,0.04)', // Reverse shadow to separate cards on top of each other
                                    }}
                                >
                                    <div className="step-content">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                                            <div style={{
                                                width: '48px',
                                                height: '48px',
                                                borderRadius: '50%',
                                                backgroundColor: '#000000',
                                                color: '#FFFFFF',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '18px',
                                                fontWeight: 600
                                            }}>
                                                {step.id}
                                            </div>
                                            <h3 className="step-title-v2" style={{ margin: 0 }}>{step.title}</h3>
                                        </div>
                                        <p className="step-desc-v2" style={{ paddingLeft: '64px' }}>{step.description}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default WorkflowSection;
