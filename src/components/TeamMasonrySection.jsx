import React from 'react';
import { motion } from 'framer-motion';
import './TeamMasonrySection.css';

const TeamMasonrySection = () => {
    // We explicitly define the 8 images according to the exact layout pattern in the first screenshot
    // Col 1: Capsule Top, Circle Bottom
    // Col 2: Circle Top, Capsule Bottom
    // Col 3: Capsule Top, Circle Bottom
    // Col 4: Circle Top, Capsule Bottom

    return (
        <section className="team-section-masonry">
            <div className="team-masonry-header">
                <h2>Meet our Team</h2>
                <p>A diverse team of passionate professionals with unique skills driving innovation and excellence in every project.</p>
            </div>

            <div className="team-masonry-grid">
                {/* Column 1 */}
                <div className="masonry-col col-1">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}
                        className="masonry-member shape-capsule"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600")' }} /* Guy glasses */
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }}
                        className="masonry-member shape-circle"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600")' }} /* Girl smiling */
                    />
                </div>

                {/* Column 2 */}
                <div className="masonry-col col-2">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }}
                        className="masonry-member shape-circle"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&q=80&w=600")' }} /* Girl yellow */
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.3 }} viewport={{ once: true }}
                        className="masonry-member shape-capsule"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600")' }} /* Girl blue blazer */
                    />
                </div>

                {/* Column 3 */}
                <div className="masonry-col col-3">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.4 }} viewport={{ once: true }}
                        className="masonry-member shape-capsule"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600")' }} /* Guy arms crossed beige */
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.5 }} viewport={{ once: true }}
                        className="masonry-member shape-circle"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600")' }} /* Girl brown bg */
                    />
                </div>

                {/* Column 4 */}
                <div className="masonry-col col-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.6 }} viewport={{ once: true }}
                        className="masonry-member shape-circle"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600")' }} /* Guy purple bg */
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.7 }} viewport={{ once: true }}
                        className="masonry-member shape-capsule"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600")' }} /* Girl pink */
                    />
                </div>
            </div>

            <div className="masonry-bottom-gradient"></div>
        </section>
    );
};

export default TeamMasonrySection;
