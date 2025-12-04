import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import '../styles/Contact.css';

const Contact = () => {
    const socialLinks = [
        { icon: <FaEnvelope />, label: "EMAIL", link: `mailto:${resumeData.personalInfo.email}` },
        { icon: <FaLinkedin />, label: "LINKEDIN", link: resumeData.personalInfo.social.linkedin },
        { icon: <FaGithub />, label: "GITHUB", link: resumeData.personalInfo.social.github }
    ];

    return (
        <section className="contact-section" id="contact">
            <div className="container">
                <div className="contact-wrapper">
                    <motion.h2
                        className="text-massive"
                        initial={{ y: 100, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        LET'S
                    </motion.h2>
                    <motion.h2
                        className="text-massive text-outline"
                        initial={{ y: 100, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        TALK
                    </motion.h2>

                    <div className="contact-links">
                        {socialLinks.map((item, index) => (
                            <motion.a
                                key={index}
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact-big-link"
                                whileHover={{ scale: 1.1, color: "var(--accent-primary)" }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span className="link-icon">{item.icon}</span>
                                <span className="link-text">{item.label}</span>
                            </motion.a>
                        ))}
                    </div>
                </div>

                <footer className="footer-bar">
                    <span>© 2025 SHUBHAM MISHRA</span>
                    <span>DESIGNED IN THE DARK</span>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
