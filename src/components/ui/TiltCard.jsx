import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function TiltCard({ children, className = '', maxTilt = 7, ...props }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const tiltX = ((y - centerY) / centerY) * -maxTilt;
    const tiltY = ((x - centerX) / centerX) * maxTilt;

    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !prefersReducedMotion && setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={
        prefersReducedMotion
          ? undefined
          : {
              rotateX: tilt.x,
              rotateY: tilt.y,
              scale: isHovered ? 1.015 : 1,
            }
      }
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 30,
      }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transformStyle: 'preserve-3d',
              perspective: 1000,
            }
      }
      className={`relative rounded-3xl transition-shadow ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
