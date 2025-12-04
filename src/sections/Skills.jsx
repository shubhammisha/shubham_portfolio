import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import '../styles/Skills.css';

const Skills = () => {
    // Grouping skills into 3 main categories as requested
    const skillCategories = [
        {
            title: "AI & INTELLIGENCE",
            skills: resumeData.skills.ai_ml
        },
        {
            title: "FULL STACK CORE",
            skills: [...resumeData.skills.languages, ...resumeData.skills.frameworks]
        },
        {
            title: "INFRASTRUCTURE & TOOLS",
            skills: [...resumeData.skills.tools, ...resumeData.skills.cloud]
        }
    ];

    return (
        <section className="skills-section" id="skills">
            <div className="container">
                <h2 className="text-massive text-outline" style={{ textAlign: 'right', marginBottom: '80px' }}>SKILLS</h2>

                <div className="skills-layout">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            className="skill-category-block"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <h3 className="category-header">0{index + 1} / {category.title}</h3>
                            <div className="skill-list-large">
                                {category.skills.map((skill, i) => (
                                    <span key={i} className="skill-item-large">{skill}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
