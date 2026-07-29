import React from 'react';
import { motion } from 'framer-motion';

export default function Card({ text, direction, isLastCard, butterflyMoving }) {
  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (dir) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      scale: 0.95
    })
  };

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="relative w-11/12 max-w-lg mx-auto bg-[#fffdfa] shadow-xl p-8 pb-12 select-none rounded-sm paper-texture z-30"
    >
      {/* Butterfly flying randomly around the card */}
      <motion.img 
        src="/butterfly.png" 
        alt="Butterfly" 
        className="absolute -top-30 -left-30 w-60 h-60 object-contain opacity-90 z-40 drop-shadow-md pointer-events-none"
        animate={butterflyMoving ? {
          x: [0, 150, 300, 150, -50, 0],
          y: [0, -50, 50, 150, 50, 0],
          rotate: [-15, 10, -5, -20, 5, -15]
        } : {
          x: 0,
          y: 0,
          rotate: -15
        }}
        transition={butterflyMoving ? {
          duration: 12,
          ease: "easeInOut",
          repeat: Infinity
        } : {
          duration: 1
        }}
      />
      {/* Tape / Scrapbook Details */}
      <div className="absolute top-[-15px] left-1/2 transform -translate-x-1/2 w-24 h-8 bg-white/50 backdrop-blur-sm shadow-sm rotate-2" />
      
      {/* Text Content */}
      <div className="text-2xl text-center font-handwriting text-[var(--color-darkest-brown)] leading-relaxed text-shadow-sm px-4 whitespace-pre-wrap">
        {isLastCard && typeof text === 'string' ? (
          text.split('❤️').map((part, index, arr) => (
            <React.Fragment key={index}>
              {part}
              {index < arr.length - 1 && (
                <img 
                  src="/strawberry.png" 
                  alt="strawberry" 
                  className="inline w-7 h-7 object-contain align-middle -mt-1 mx-1" 
                />
              )}
            </React.Fragment>
          ))
        ) : (
          text
        )}
      </div>

    </motion.div>
  );
}
