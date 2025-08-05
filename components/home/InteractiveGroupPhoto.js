'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import styles from './InteractiveGroupPhoto.module.css';

const InteractiveGroupPhoto = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [holePosition, setHolePosition] = useState({ x: 50, y: 50 });
  const imageRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!imageRef.current) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setHolePosition({ x, y });
  };

  // Using a single group image approach like in the reference
  const teamData = {
    cartoonImage: "/images/team/cartoon-group.jpg", // Placeholder - cartoon/illustrated group photo
    realImage: "/images/team/real-group.jpg", // Placeholder - real group photo
    members: [
      { name: "Arjun Sharma", role: "House Captain" },
      { name: "Priya Patel", role: "Vice Captain" },
      { name: "Rahul Kumar", role: "Sports Secretary" },
      { name: "Sneha Reddy", role: "Cultural Secretary" },
      { name: "Karthik Nair", role: "Tech Lead" },
      { name: "Ananya Singh", role: "Creative Head" },
      { name: "Dev Patel", role: "Event Coordinator" },
      { name: "Maya Singh", role: "Academic Head" }
    ]
  };

  return (
    <div className={styles.photoSection}>
      <motion.div
        className={styles.photoContainer}
        ref={imageRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Cartoon Image Layer */}
        <motion.div 
          className={styles.cartoonLayer}
          animate={{ 
            scale: isHovered ? 1.02 : 1,
            filter: isHovered ? 'brightness(1.1)' : 'brightness(1)'
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Placeholder for cartoon group image */}
          <div className={styles.cartoonImagePlaceholder}>
            <div className={styles.placeholderContent}>
              <h3>🎨 Cartoon Group Photo</h3>
              <p>Illustrated/Cartoon style team photo will go here</p>
              <div className={styles.membersList}>
                {teamData.members.map((member, index) => (
                  <span key={index} className={styles.memberTag}>
                    {member.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          {/* Magical Effects */}
          <div className={styles.magicalEffects}>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className={styles.sparkle}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, 180, 360]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut"
                }}
                style={{
                  left: `${10 + (i * 15)}%`,
                  top: `${20 + (i % 3) * 20}%`
                }}
              >
                ✨
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Real Photo Layer with Hole Effect */}
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              className={styles.realLayer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Real photo background - shown through hole */}
              <div className={styles.realPhotoBackground}>
                <div className={styles.realImagePlaceholder}>
                  <h3>📸 Real Group Photo</h3>
                  <p>Actual team photo will be revealed here</p>
                  <div className={styles.holeMessage}>
                    Move your mouse to peek through! 
                  </div>
                </div>
              </div>

              {/* Moving hole mask effect */}
              <div
                className={styles.holeMask}
                style={{
                  background: `radial-gradient(circle 100px at ${holePosition.x}% ${holePosition.y}%, transparent 0%, transparent 80px, black 120px)`
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instruction Text */}
        <motion.div
          className={styles.instructionText}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 0 : 1, y: isHovered ? 10 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className={styles.hoverIcon}>👆</span>
          Hover to reveal the real faces!
        </motion.div>
      </motion.div>
    </div>
  );
};

export default InteractiveGroupPhoto;