'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './ButterflyTransition.module.css';

const ButterflyTransition = ({ children }) => {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  useEffect(() => {
    if (pathname !== prevPathname) {
      setIsTransitioning(true);
      setPrevPathname(pathname);
      
      // Reset transition state after animation completes
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 1200);
      
      return () => clearTimeout(timer);
    }
  }, [pathname, prevPathname]);

  const butterflyVariants = {
    initial: { 
      x: '-100vw', 
      y: '100vh', 
      rotate: -45,
      scale: 0.5,
      opacity: 0
    },
    animate: { 
      x: '100vw', 
      y: '-100vh', 
      rotate: 45,
      scale: 1,
      opacity: [0, 1, 1, 1, 0],
      transition: {
        duration: 1.2,
        ease: "easeInOut",
        times: [0, 0.2, 0.5, 0.8, 1]
      }
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  const pageVariants = {
    initial: { 
      opacity: 0,
      scale: 0.95,
      y: 20
    },
    animate: { 
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: 0.6,
        duration: 0.6,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0,
      scale: 1.05,
      y: -20,
      transition: {
        duration: 0.4,
        ease: "easeIn"
      }
    }
  };

  return (
    <>
      {/* Butterfly Animation Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className={styles.butterflyContainer}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={butterflyVariants}
          >
            <div className={styles.butterfly}>
              <div className={styles.butterflyBody}></div>
              <div className={styles.butterflyWings}>
                <div className={`${styles.wing} ${styles.wingLeft}`}>
                  <div className={styles.wingTop}></div>
                  <div className={styles.wingBottom}></div>
                </div>
                <div className={`${styles.wing} ${styles.wingRight}`}>
                  <div className={styles.wingTop}></div>
                  <div className={styles.wingBottom}></div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content with Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageVariants}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default ButterflyTransition;