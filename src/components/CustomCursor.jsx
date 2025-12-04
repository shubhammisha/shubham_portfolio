import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/CustomCursor.css';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <motion.div
            className="cursor-dot"
            animate={{
                x: mousePosition.x - (isHovering ? 20 : 10),
                y: mousePosition.y - (isHovering ? 20 : 10),
                scale: isHovering ? 1.5 : 1,
                backgroundColor: isHovering ? "#D4AF37" : "#fff"
            }}
            transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
        />
    );
};

export default CustomCursor;
