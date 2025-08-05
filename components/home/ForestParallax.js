'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './ForestParallax.module.css';

const ForestParallax = ({ children }) => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Smooth spring animations for mouse parallax
  const mouseX = useSpring(mousePosition.x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(mousePosition.y, { stiffness: 150, damping: 15 });

  // Parallax transforms based on scroll
  const roadProgress = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const treeLeftX = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const treeRightX = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const treeScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const roadScale = useTransform(scrollYProgress, [0, 1], [1, 2]);
  const fogOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.3, 0.6, 0.8]);

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      setMousePosition({
        x: (clientX - innerWidth / 2) / innerWidth,
        y: (clientY - innerHeight / 2) / innerHeight
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={styles.forestContainer} ref={containerRef}>
      {/* Background Gradient */}
      <div className={styles.backgroundGradient} />
      
      {/* Fog/Mist Overlay */}
      <motion.div 
        className={styles.fogOverlay}
        style={{ opacity: fogOpacity }}
      />
      
      {/* Back Layer Trees */}
      <motion.div 
        className={styles.treeLayer}
        style={{ 
          x: useTransform(mouseX, (value) => value * 10),
          y: useTransform(mouseY, (value) => value * 5)
        }}
      >
        <motion.div 
          className={`${styles.treesBack} ${styles.treesLeft}`}
          style={{ 
            x: treeLeftX,
            scale: treeScale
          }}
        />
        <motion.div 
          className={`${styles.treesBack} ${styles.treesRight}`}
          style={{ 
            x: treeRightX,
            scale: treeScale
          }}
        />
      </motion.div>

      {/* Middle Layer Trees */}
      <motion.div 
        className={styles.treeLayer}
        style={{ 
          x: useTransform(mouseX, (value) => value * 20),
          y: useTransform(mouseY, (value) => value * 10)
        }}
      >
        <motion.div 
          className={`${styles.treesMiddle} ${styles.treesLeft}`}
          style={{ 
            x: useTransform(treeLeftX, (value) => value * 1.5),
            scale: useTransform(treeScale, (value) => value * 1.2)
          }}
        />
        <motion.div 
          className={`${styles.treesMiddle} ${styles.treesRight}`}
          style={{ 
            x: useTransform(treeRightX, (value) => value * 1.5),
            scale: useTransform(treeScale, (value) => value * 1.2)
          }}
        />
      </motion.div>

      {/* Forest Road */}
      <motion.div 
        className={styles.roadContainer}
        style={{ 
          x: useTransform(mouseX, (value) => value * 15),
          y: useTransform(mouseY, (value) => value * 8)
        }}
      >
        <motion.div 
          className={styles.road}
          style={{ 
            scaleY: roadScale,
            transformOrigin: 'bottom center'
          }}
        />
        <motion.div 
          className={styles.roadLines}
          style={{ 
            scaleY: roadScale,
            transformOrigin: 'bottom center'
          }}
        />
      </motion.div>

      {/* Front Layer Trees */}
      <motion.div 
        className={styles.treeLayer}
        style={{ 
          x: useTransform(mouseX, (value) => value * 30),
          y: useTransform(mouseY, (value) => value * 15)
        }}
      >
        <motion.div 
          className={`${styles.treesFront} ${styles.treesLeft}`}
          style={{ 
            x: useTransform(treeLeftX, (value) => value * 2),
            scale: useTransform(treeScale, (value) => value * 1.8)
          }}
        />
        <motion.div 
          className={`${styles.treesFront} ${styles.treesRight}`}
          style={{ 
            x: useTransform(treeRightX, (value) => value * 2),
            scale: useTransform(treeScale, (value) => value * 1.8)
          }}
        />
      </motion.div>

      {/* Content Sections */}
      <div className={styles.contentContainer}>
        {children}
      </div>

      {/* Magical Particles */}
      <div className={styles.particles}>
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.particle}
            animate={{
              y: [-20, -100],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3
            }}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ForestParallax;