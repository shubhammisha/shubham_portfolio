import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaArrowLeft, FaLinkedin, FaGithub } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { resumeData } from '../data/resume';
import '../styles/HireMe.css';

const HireMe = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0, scale: 0.8 },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: { type: "spring", stiffness: 200, damping: 10 }
        }
    };

    const socialLinks = [
        {
            icon: <FaWhatsapp />,
            label: "WhatsApp",
            link: "https://wa.me/919634062778",
            color: "#25D366"
        },
        {
            icon: <FaEnvelope />,
            label: "Mail",
            link: `mailto:${resumeData.personalInfo.email}`,
            color: "#EA4335"
        },
        {
            icon: <FaLinkedin />,
            label: "LinkedIn",
            link: resumeData.personalInfo.social.linkedin,
            color: "#0077B5"
        },
        {
            icon: <FaGithub />,
            label: "GitHub",
            link: resumeData.personalInfo.social.github,
            color: "#ffffff"
        }
    ];

    return (
        <div className="hire-me-page">
            <div className="noise-overlay"></div>
            <Link to="/" className="back-button">
                <FaArrowLeft /> BACK
            </Link>

            <motion.div
                className="hire-content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h1 variants={itemVariants} className="hire-title">
                    CONNECT
                </motion.h1>

                <div className="contact-grid">
                    {socialLinks.map((item, index) => (
                        <motion.a
                            key={index}
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-card-minimal"
                            variants={itemVariants}
                            whileHover={{
                                scale: 1.1,
                                rotate: Math.random() * 4 - 2,
                                boxShadow: `0 0 20px ${item.color}40`,
                                borderColor: item.color
                            }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <div className="icon-wrapper" style={{ color: item.color }}>
                                {item.icon}
                            </div>
                            <h3>{item.label}</h3>
                        </motion.a>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default HireMe;
