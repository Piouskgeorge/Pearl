import React from 'react';
import { motion } from 'framer-motion';
import piousgeorge from '../images/piousgeorge.jpg';
import krishna from '../images/krishna.jpg';
import rubin from '../images/rubin.jpg';
import kavin from '../images/kavin.jpg';
import bhoopesh from '../images/bhoopesh.jpg';
import './MeetOurTeamSection.css';

const teamMembers = [
    {
        name: "Pious K George",
        role: "Cybersecurity & DevOps",
        image: piousgeorge,
        objectPosition: "center 5%",
        linkedin: "https://www.linkedin.com/in/pious-george"
    },
    {
        name: "Krishna Paresh Raichura",
        role: "AI Developer & lead",
        image: krishna,
        objectPosition: "center 25%",
        linkedin: "https://www.linkedin.com/in/krishna-raichura"
    },
    {
        name: "RubinKumar K",
        role: "Full Stack Developer",
        image: rubin,
        objectPosition: "center 5%", // Shifts up slightly
        linkedin: "https://www.linkedin.com/in/rubin-kumar-k-78628020a"
    },
    {
        name: "Kavin Kannan T",
        role: "Devops & Sales",
        image: kavin,
        objectPosition: "center 15%",
        linkedin: "https://www.linkedin.com/in/kavin-kannan-88110a2ba"
    },
    {
        name: "Bhoopesh A G ",
        role: "UI/UX Designer",
        image: bhoopesh,
        objectPosition: "center 15%",
        linkedin: "https://www.linkedin.com/in/bhoopesh-ag"
    }
];

const LinkedInIcon = () => (
    <svg className="team-social-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
);

const MeetOurTeamSection = () => {
    return (
        <section className="meet-our-team-section">
            <div className="team-container">
                <div className="team-header">
                    <div className="team-eyebrow">
                        <div className="team-eyebrow-dot"></div>
                        <span>Services</span>
                    </div>
                    <h2 className="team-title">Meet the Kripio team</h2>
                    <p className="team-description">
                        Meet the talented individuals who drive our company's success with their dedication, expertise, and passion for innovation
                    </p>
                </div>

                <div className="team-grid">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={index}
                            className="team-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <img
                                src={member.image}
                                alt={member.name}
                                className="team-card-image"
                                style={{ objectPosition: member.objectPosition || 'center top' }}
                                loading="lazy"
                            />
                            <div className="team-info-box">
                                <div className="team-info-text">
                                    <h3 className="team-member-name">{member.name}</h3>
                                    <p className="team-member-role">{member.role}</p>
                                </div>
                                <a href={member.linkedin || "#"} target="_blank" rel="noopener noreferrer" aria-label={`${member.name}'s LinkedIn`} className="team-social-button">
                                    <LinkedInIcon />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MeetOurTeamSection;
