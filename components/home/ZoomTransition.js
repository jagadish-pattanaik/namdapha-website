'use client';

import { useEffect, useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

export default function ZoomTransition({ children }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Transform the zoom letter based on scroll
  const letterScale = useTransform(scrollYProgress, [0, 0.3, 1], [1, 8, 20]);
  const letterOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6], [1, 0.8, 0]);
  const containerOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.5, 0]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const zoomLetter = document.querySelector('.zoom-letter');
      
      if (zoomLetter && scrolled > 50) {
        const progress = Math.min((scrolled - 50) / 800, 1);
        const scale = 1 + (progress * 30);
        
        zoomLetter.style.transform = `scale(${scale})`;
        zoomLetter.style.opacity = Math.max(1 - progress * 1.2, 0);
        
        // Hide other letters gradually
        const otherLetters = document.querySelectorAll('.letter:not(.zoom-letter)');
        otherLetters.forEach(letter => {
          letter.style.opacity = Math.max(1 - progress * 1.8, 0);
        });
        
        // Create transition into forest
        const heroSection = document.querySelector('.hero-section');
        if (heroSection && progress > 0.8) {
          const fadeProgress = (progress - 0.8) / 0.2;
          heroSection.style.filter = `brightness(${1 - fadeProgress * 0.7})`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="zoom-transition-container">
      <motion.div
        style={{ opacity: containerOpacity }}
        className="zoom-content"
      >
        {children}
      </motion.div>
      
      <style jsx>{`
        .zoom-transition-container {
          position: relative;
          height: 150vh;
        }
        
        .zoom-content {
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}