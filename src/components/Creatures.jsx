import React from 'react';
import { motion } from 'framer-motion';

export function Cat() {
  return (
    <motion.div 
      className="absolute bottom-5 right-10 md:right-32 w-16 h-16 pointer-events-none"
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 2, delay: 1 }}
    >
      {/* Simple SVG representation of a sleeping/sitting white cat */}
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 80 Q 20 50 50 50 Q 80 50 80 80 Z" fill="#ffffff" />
        {/* Ears */}
        <path d="M25 55 L 20 30 L 40 50 Z" fill="#ffffff" />
        <path d="M75 55 L 80 30 L 60 50 Z" fill="#ffffff" />
        {/* Closed Eyes */}
        <path d="M35 65 Q 40 70 45 65" stroke="#464858" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M55 65 Q 60 70 65 65" stroke="#464858" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}
