import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaArrowRight } from 'react-icons/fa';
import '../styles/Projects.css';

const Projects = () => {
    return (
        <section className="projects-section" id="projects">
            <div className="container">
                <h2 className="text-massive" style={{ marginBottom: '100px' }}>PROJECTS</h2>

                <div className="projects-list">
                    {resumeData.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="project-item"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="project-number">0{index + 1}</div>
                            <div className="project-info">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>
                                <div className="project-tags">
                                    {project.tech.map((t, i) => <span key={i}>{t}</span>)}
                                </div>
                            </div>
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                                <FaArrowRight />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
