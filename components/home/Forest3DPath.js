'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './Forest3DPath.module.css';

const Forest3DPath = ({ children }) => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Enhanced 3D depth transforms for forward movement
  const pathProgress = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const treeLeftMove = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const treeRightMove = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const treeScale = useTransform(scrollYProgress, [0, 1], [1, 3]);
  const pathWidth = useTransform(scrollYProgress, [0, 1], [300, 1000]);
  const pathPerspective = useTransform(scrollYProgress, [0, 1], [1000, 200]);
  const fogOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.2, 0.5, 0.8, 1]);
  const depthBlur = useTransform(scrollYProgress, [0, 1], [0, 6]);

  // Mouse movement for subtle 3D effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      setMousePosition({
        x: (clientX - innerWidth / 2) / innerWidth * 20,
        y: (clientY - innerHeight / 2) / innerHeight * 10
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={styles.forest3DContainer} ref={containerRef}>
      {/* Background Sky Gradient */}
      <div className={styles.skyBackground} />
      
      {/* Distance Fog/Mist */}
      <motion.div 
        className={styles.distanceFog}
        style={{ opacity: fogOpacity }}
      />
      
      {/* 3D Forest Layers - Background to Foreground */}
      
      {/* Distant Trees (Background) */}
      <motion.div 
        className={styles.forestLayer}
        style={{ 
          transform: `translateX(${mousePosition.x * 0.5}px) translateY(${mousePosition.y * 0.2}px)`
        }}
      >
        <div className={styles.distantTrees}>
          <div className={styles.treeRow}>
            {[...Array(12)].map((_, i) => (
              <div key={i} className={`${styles.distantTree} ${styles[`tree${i % 4}`]}`} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Mid-distance Trees */}
      <motion.div 
        className={styles.forestLayer}
        style={{ 
          transform: `translateX(${mousePosition.x * 1}px) translateY(${mousePosition.y * 0.5}px)`
        }}
      >
        <motion.div 
          className={styles.midTrees}
          style={{ 
            x: treeLeftMove,
            scale: useTransform(treeScale, value => value * 0.8),
            filter: `blur(${depthBlur}px)`
          }}
        >
          <div className={styles.leftTreeGroup}>
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`${styles.midTree} ${styles[`midTreeLeft${i % 3}`]}`} />
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className={styles.midTrees}
          style={{ 
            x: treeRightMove,
            scale: useTransform(treeScale, value => value * 0.8),
            filter: `blur(${depthBlur}px)`
          }}
        >
          <div className={styles.rightTreeGroup}>
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`${styles.midTree} ${styles[`midTreeRight${i % 3}`]}`} />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* The 3D Forest Path */}
      <motion.div 
        className={styles.pathContainer}
        style={{ 
          transform: `translateX(${mousePosition.x * 1.5}px) translateY(${mousePosition.y * 0.8}px)`
        }}
      >
        <motion.div 
          className={styles.forestPath}
          style={{ 
            width: pathWidth,
            transform: `perspective(${pathPerspective}px) rotateX(45deg)`
          }}
        >
          {/* Path surface */}
          <div className={styles.pathSurface} />
          
          {/* Path edges/sides */}
          <div className={styles.pathEdgeLeft} />
          <div className={styles.pathEdgeRight} />
          
          {/* Path markers going into distance */}
          <div className={styles.pathMarkers}>
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className={styles.pathMarker}
                style={{
                  transform: `translateZ(${-i * 50}px) scale(${1 - i * 0.02})`,
                  opacity: 1 - (i * 0.04)
                }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Foreground Trees (closest to viewer) */}
      <motion.div 
        className={styles.forestLayer}
        style={{ 
          transform: `translateX(${mousePosition.x * 2}px) translateY(${mousePosition.y * 1}px)`
        }}
      >
        <motion.div 
          className={styles.foregroundTrees}
          style={{ 
            x: useTransform(treeLeftMove, value => value * 1.5),
            scale: treeScale,
            filter: `blur(${useTransform(depthBlur, value => value * 0.5)}px)`
          }}
        >
          <div className={styles.leftForeground}>
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`${styles.foregroundTree} ${styles[`fgTreeLeft${i % 2}`]}`} />
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className={styles.foregroundTrees}
          style={{ 
            x: useTransform(treeRightMove, value => value * 1.5),
            scale: treeScale,
            filter: `blur(${useTransform(depthBlur, value => value * 0.5)}px)`
          }}
        >
          <div className={styles.rightForeground}>
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`${styles.foregroundTree} ${styles[`fgTreeRight${i % 2}`]}`} />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Particles/Spores */}
      <div className={styles.floatingParticles}>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.particle}
            animate={{
              y: [0, -100, -200],
              x: [0, Math.sin(i) * 50, Math.sin(i + 1) * 30],
              opacity: [0, 0.8, 0],
              scale: [0.5, 1, 0.3]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${60 + Math.random() * 40}%`
            }}
          />
        ))}
      </div>

      {/* Content sections floating in the forest */}
      <div className={styles.contentSections}>
        {children}
      </div>

      {/* Atmospheric lighting effects */}
      <div className={styles.lightRays}>
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.lightRay}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scaleY: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: i * 1.2,
              ease: "easeInOut"
            }}
            style={{
              left: `${20 + i * 15}%`,
              transform: `rotate(${-10 + i * 5}deg)`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Forest3DPath;