import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import Lenis from 'lenis';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Certifications from './sections/Certifications';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import HireMe from './pages/HireMe';

function App() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <Router>
            <CustomCursor />
            <AnimatePresence mode="wait">
                <Routes>
                    <Route path="/" element={
                        <>
                            <Navbar />
                            <main>
                                <Hero />
                                <About />
                                <Skills />
                                <Certifications />
                                <Projects />
                                <Contact />
                            </main>
                        </>
                    } />
                    <Route path="/hire-me" element={<HireMe />} />
                </Routes>
            </AnimatePresence>
        </Router>
    );
}

export default App;
