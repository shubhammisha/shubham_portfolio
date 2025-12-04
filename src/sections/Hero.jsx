import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import '../styles/Hero.css';

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);

    return (
        <section className="hero-section" id="origin">
            <div className="hero-container">
                {/* Removed the complex layering that was causing visibility issues */}
                <div className="hero-content-center">
                    <motion.h1
                        className="text-massive main-title"
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        SHUBHAM
                        <br />
                        <span className="text-gold">MISHRA</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                    >
                        <Link to="/hire-me" className="hire-btn-large">
                            HIRE ME
                        </Link>
                    </motion.div>
                </div>

                <div className="hero-footer">
                    <div className="scroll-indicator">
                        <span>SCROLL TO EXPLORE</span>
                        <div className="line"></div>
                    </div>
                    <div className="hero-role">
                        AI & ML ENGINEER
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
