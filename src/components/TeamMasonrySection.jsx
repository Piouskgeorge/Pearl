import React from 'react';
import { motion } from 'framer-motion';
import './TeamMasonrySection.css';
import rubin from '../images/rubin.jpg';
import piousgeorge from '../images/piousgeorge.jpg';
import krishna from '../images/krishna.jpg';
import kavin from '../images/kavin.jpg';
import bhoopesh from '../images/bhoopesh.jpg';

const TeamMasonrySection = () => {
    return (
        <section className="team-section-masonry">
            <div className="team-masonry-header">
                <h2>Meet our Team</h2>
                <p>A diverse team of passionate professionals with unique skills driving innovation and excellence in every project.</p>
            </div>

            <div className="team-masonry-grid">
                {/* Column 1 */}
                <div className="masonry-col">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
                        className="masonry-member shape-capsule"
                        role="img"
                        aria-label="Photo of Rubin, Founder & CEO"
                        style={{ backgroundImage: `url(${rubin})` }}
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
                        className="masonry-member shape-circle"
                        role="img"
                        aria-label="Photo of Pious George, CTO"
                        style={{ backgroundImage: `url(${piousgeorge})` }}
                    />
                </div>

                {/* Column 2 - Centered */}
                <div className="masonry-col col-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}
                        className="masonry-member shape-large-capsule"
                        role="img"
                        aria-label="Photo of Krishna, Lead Developer"
                        style={{ backgroundImage: `url(${krishna})` }}
                    />
                </div>

                {/* Column 3 */}
                <div className="masonry-col">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} viewport={{ once: true }}
                        className="masonry-member shape-circle"
                        role="img"
                        aria-label="Photo of Bhoopesh, AI Engineer"
                        style={{ backgroundImage: `url(${bhoopesh})` }}
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} viewport={{ once: true }}
                        className="masonry-member shape-capsule"
                        role="img"
                        aria-label="Photo of Kavin, UI/UX Designer"
                        style={{ backgroundImage: `url(${kavin})` }}
                    />
                </div>
            </div>

            <div className="masonry-bottom-gradient"></div>
        </section>
    );
};

export default TeamMasonrySection;
