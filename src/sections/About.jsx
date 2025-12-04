import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import '../styles/About.css';

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="container">
                <div className="about-header">
                    <motion.h2
                        className="text-massive"
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        ABOUT
                    </motion.h2>
                    <motion.h2
                        className="text-massive text-outline"
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        ME
                    </motion.h2>
                </div>

                <div className="about-content">
                    <div className="bio-block">
                        <p className="bio-text">
                            {resumeData.personalInfo.bio}
                        </p>

                        <div className="education-block">
                            <h3 className="section-subtitle">EDUCATION</h3>
                            {resumeData.education.map((edu, index) => (
                                <div key={index} className="edu-item">
                                    <span className="edu-year">{edu.year}</span>
                                    <div className="edu-details">
                                        <h4>{edu.school}</h4>
                                        <p>{edu.degree}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="stats-block" id="experience">
                        <h3 className="section-subtitle">EXPERIENCE</h3>
                        {resumeData.experience.map((exp, index) => (
                            <div key={index} className="exp-item">
                                <span className="exp-year">{exp.duration.split(' ')[0]}</span>
                                <div className="exp-details">
                                    <h4>{exp.company}</h4>
                                    <p className="exp-role">{exp.role}</p>
                                    <ul className="exp-desc">
                                        {exp.description.slice(0, 2).map((desc, i) => (
                                            <li key={i}>{desc}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
