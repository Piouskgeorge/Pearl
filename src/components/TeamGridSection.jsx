import React from 'react';
import { motion } from 'framer-motion';
import './TeamGridSection.css';

const teamMembers = [
    {
        name: "Lisa Thompson",
        role: "Customer Success Manager",
        desc: "Dedicated to ensuring customer satisfaction and success, with a proactive approach to client support and retention.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Laura Davis",
        role: "COO",
        desc: "Operations specialist with a background in scaling startups, ensuring smooth and efficient company operations.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Tom White",
        role: "Head of Product",
        desc: "Passionate product manager focused on delivering user-centric solutions that meet market needs.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "James Wilson",
        role: "CTO",
        desc: "Technical guru with a passion for developing scalable and secure cloud-based applications.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Sarah Williams",
        role: "Director of Sales",
        desc: "Sales strategist with a proven track record of expanding market reach and driving revenue growth.",
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "David Miller",
        role: "Lead Software Engineer",
        desc: "Senior developer with a knack for building robust software architectures and mentoring engineering teams.",
        image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Emily Johnson",
        role: "Marketing",
        desc: "Marketing expert specializing in digital strategies and brand growth for SaaS products.",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=300"
    },
    {
        name: "Jillie Bernard",
        role: "Founder & CEO",
        desc: "Visionary leader with over 15 years of experience in the tech industry, driving innovative SaaS solutions.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300"
    }
];

const LinkedInIcon = () => (
    <svg className="grid-social-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
);

const TwitterIcon = () => (
    <svg className="grid-social-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
    </svg>
);

const GlobeIcon = () => (
    <svg className="grid-social-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
);

const TeamGridSection = () => {
    return (
        <section className="team-grid-section">
            <div className="team-grid-top-gradient"></div>

            <div className="team-grid-header">
                <h2>The Futureblox Team</h2>
                <p>A diverse group of passionate professionals, each bringing unique skills and experiences to drive innovation and excellence in every project we undertake.</p>
            </div>

            <div className="team-grid-container">
                {teamMembers.map((member, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="team-grid-card"
                    >
                        <div
                            className="team-grid-avatar"
                            style={{ backgroundImage: `url(${member.image})` }}
                        ></div>
                        <h3 className="team-grid-name">{member.name}</h3>
                        <p className="team-grid-role">{member.role}</p>
                        <p className="team-grid-desc">{member.desc}</p>
                        <div className="team-grid-socials">
                            <LinkedInIcon />
                            <TwitterIcon />
                            <GlobeIcon />
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default TeamGridSection;
