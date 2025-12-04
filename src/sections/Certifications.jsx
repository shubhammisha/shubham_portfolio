import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import '../styles/Certifications.css';

const Certifications = () => {
    return (
        <section className="certifications-section" id="achievements">
            <div className="container">
                <h2 className="text-massive text-outline" style={{ fontSize: 'clamp(3rem, 8vw, 10rem)', marginBottom: '60px' }}>
                    BADGES
                </h2>

                <div className="cert-list">
                    {resumeData.certifications.map((cert, index) => (
                        <motion.a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={index}
                            className="cert-item"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="cert-name">{cert.title}</span>
                            <span className="cert-org">{cert.issuer}</span>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
