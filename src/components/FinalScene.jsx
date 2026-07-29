import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen } from 'lucide-react';

const HeartShower = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl"
          initial={{ 
            x: `${Math.random() * 100}vw`, 
            y: -50,
            opacity: 1,
            rotate: 0
          }}
          animate={{ 
            y: '110vh',
            x: `${(Math.random() - 0.5) * 50 + 50}vw`,
            opacity: [1, 1, 0],
            rotate: 360
          }}
          transition={{ 
            duration: 2 + Math.random() * 3, 
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "linear"
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};

export default function FinalScene({ onReset }) {
  const [showHearts, setShowHearts] = useState(false);
  const [cringePos, setCringePos] = useState({ x: 0, y: 0 });

  // Automatically return the button to its original place after it escapes
  useEffect(() => {
    if (cringePos.x !== 0 || cringePos.y !== 0) {
      const timer = setTimeout(() => {
        setCringePos({ x: 0, y: 0 });
      }, 1500); // waits 1.5 seconds before sneaking back
      return () => clearTimeout(timer);
    }
  }, [cringePos]);

  const handleCringeHover = () => {
    // Move randomly left or right (X), and only UP (negative Y)
    const randomX = (Math.random() - 0.5) * 300; // -150 to 150
    const randomY = -(Math.random() * 150 + 50); // -50 to -200
    setCringePos({ x: randomX, y: randomY });
  };

  const photos = [
    "/left.png",
    "/middle.png",
    "/right.png"
  ];

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center z-30 pt-10 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      {/* Read Again Button - Top Left */}
      <motion.button
        className="absolute top-6 left-6 z-50 flex items-center gap-2 bg-[var(--color-darkest-brown)]/80 backdrop-blur-md border border-[var(--color-peach-tan)] text-[var(--color-peach-tan)] px-6 py-2.5 rounded-full font-sans tracking-widest uppercase text-xs hover:bg-[var(--color-brown)] transition-colors shadow-lg"
        onClick={onReset}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <BookOpen size={16} />
        Read Again
      </motion.button>

      {showHearts && <HeartShower />}

      {/* Big Tree shape (abstract/simple representation using a soft dark shadow) */}
      <div className="absolute top-0 left-0 right-0 h-[40vh] bg-gradient-to-b from-[#1e293b] to-transparent opacity-50 blur-3xl pointer-events-none" />

      {/* Fairy Lights (hanging from the top) */}
      <div className="absolute top-0 w-full h-[20vh] pointer-events-none flex justify-around px-10">
        {[...Array(8)].map((_, i) => (
          <motion.div 
            key={i} 
            className="w-1.5 h-1.5 bg-yellow-100 rounded-full shadow-[0_0_10px_2px_rgba(253,224,71,0.8)]"
            style={{ marginTop: `${Math.random() * 15}vh` }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2 + Math.random() * 2, repeat: Infinity }}
          />
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-6 mt-16 max-w-2xl">
        {photos.map((url, i) => (
          <motion.div
            key={i}
            className="w-32 h-40 md:w-48 md:h-64 bg-white p-2 pb-6 shadow-2xl rounded-sm transform origin-top rotate-[-2deg]"
            style={{ rotate: `${(i - 1) * 6}deg` }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
          >
            <div className="w-full h-full bg-gray-200 overflow-hidden">
              <img src={url} alt="memory" className="w-full h-full object-cover grayscale-[30%] sepia-[20%]" />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="text-center font-handwriting text-2xl md:text-3xl text-white text-shadow-sm mb-8 max-w-2xl px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        "No matter where life takes us, this little garden will always have a place for you."
      </motion.div>

      <motion.div
        className="flex flex-col items-center gap-4 mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <div className="text-white font-handwriting text-2xl text-shadow-sm">
          did you love this?
        </div>
        
        <div className="flex items-center mb-4 relative h-12">
          <button 
            onClick={() => setShowHearts(true)}
            className="px-6 py-2 w-[150px] bg-pink-700 hover:bg-pink-600 border border-pink-500 text-white rounded-full font-sans text-sm tracking-wide transition-colors shadow-lg"
          >
            aww, yessss
          </button>
          
          <motion.button 
            onMouseEnter={handleCringeHover}
            animate={{ x: cringePos.x, y: cringePos.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="px-6 py-2 w-[150px] bg-stone-700 border border-stone-600 text-stone-200 hover:bg-stone-600 rounded-full font-sans text-sm tracking-wide shadow-lg absolute right-0 translate-x-[110%]"
            style={{ left: '0%', right: 'auto' }}
          >
            no, cringee
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
