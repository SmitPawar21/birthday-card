import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Card from './Card';
import FinalScene from './FinalScene';
import { storyParagraphs } from '../data/story';

export default function StoryFlow({ progress, setProgress }) {
  const [step, setStep] = useState('welcome'); // welcome, story, final
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for next, -1 for prev
  const [butterflyMoving, setButterflyMoving] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const toggleButterfly = () => {
    if (butterflyMoving) {
      setShowConfirmModal(true);
    } else {
      setButterflyMoving(true);
    }
  };

  const confirmStop = () => {
    setButterflyMoving(false);
    setShowConfirmModal(false);
  };

  const cancelStop = () => {
    setShowConfirmModal(false);
  };

  // Update global progress based on current card
  useEffect(() => {
    if (step === 'welcome') {
      setProgress(0);
    } else if (step === 'story') {
      setProgress((currentCardIndex + 1) / storyParagraphs.length);
    } else if (step === 'final') {
      setProgress(1);
    }
  }, [step, currentCardIndex, setProgress]);

  const startStory = () => {
    setStep('story');
    setCurrentCardIndex(0);
    setDirection(1);
  };

  const nextCard = () => {
    setDirection(1);
    if (currentCardIndex < storyParagraphs.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    } else {
      setStep('final');
    }
  };

  const prevCard = () => {
    setDirection(-1);
    if (currentCardIndex > 0) {
      setCurrentCardIndex(prev => prev - 1);
    } else {
      setStep('welcome');
    }
  };

  const resetStory = () => {
    setStep('welcome');
    setCurrentCardIndex(0);
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
      
      {/* Container for pointer events only where necessary */}
      <div className="pointer-events-auto w-full h-full flex flex-col items-center justify-center relative">
        
        <AnimatePresence mode="wait" custom={direction}>
          {step === 'welcome' && (
            <motion.div
              key="welcome"
              className="text-center z-30 flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 1 } }}
              transition={{ duration: 2 }}
            >
              <h1 className="text-5xl md:text-7xl font-handwriting text-white mb-8 text-shadow-sm">
                A Special Place for You
              </h1>
              <button 
                onClick={startStory}
                className="px-8 py-3 bg-[var(--color-muted-rose)] text-white rounded-full shadow-lg border border-[var(--color-peach-tan)] hover:bg-[var(--color-brown)] hover:scale-105 transition-all font-sans tracking-widest uppercase text-sm"
              >
                Start here
              </button>
            </motion.div>
          )}

          {step === 'story' && (
            <div key="story-container" className="absolute inset-0 flex flex-col items-center justify-center">

              <div className="relative w-full max-w-2xl flex items-center justify-center mt-10">
                
                {/* Left Arrow */}
                <button 
                  onClick={prevCard} 
                  className="group relative absolute left-2 md:-left-16 z-50 p-3 text-pink-200 hover:text-pink-100 bg-black/20 hover:bg-black/40 shadow-[0_0_15px_rgba(244,114,182,0.4)] hover:shadow-[0_0_25px_rgba(244,114,182,0.8)] border border-pink-400/30 rounded-full backdrop-blur-md transition-all hover:scale-110"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 rounded-full bg-pink-400/20 blur-md pointer-events-none"
                  />
                  {/* Sparkles */}
                  <motion.div animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0 }} className="absolute top-1 left-2 w-1.5 h-1.5 bg-pink-300 rounded-full pointer-events-none" />
                  <motion.div animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }} transition={{ repeat: Infinity, duration: 2, delay: 0.5 }} className="absolute bottom-2 right-1 w-2 h-2 bg-pink-200 rounded-full pointer-events-none" />
                  <motion.div animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }} transition={{ repeat: Infinity, duration: 1.8, delay: 1 }} className="absolute top-1/2 -left-1 w-1 h-1 bg-pink-100 rounded-full pointer-events-none" />
                  
                  <ChevronLeft size={40} className="relative z-10 drop-shadow-md" />
                </button>

                {/* The Card */}
                <Card 
                  key={`card-${currentCardIndex}`}
                  text={storyParagraphs[currentCardIndex]}
                  direction={direction}
                  isLastCard={currentCardIndex === storyParagraphs.length - 1}
                  butterflyMoving={butterflyMoving}
                />

                {/* Right Arrow */}
                <button 
                  onClick={nextCard} 
                  className="group relative absolute right-2 md:-right-16 z-50 p-3 text-pink-200 hover:text-pink-100 bg-black/20 hover:bg-black/40 shadow-[0_0_15px_rgba(244,114,182,0.4)] hover:shadow-[0_0_25px_rgba(244,114,182,0.8)] border border-pink-400/30 rounded-full backdrop-blur-md transition-all hover:scale-110"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 rounded-full bg-pink-400/20 blur-md pointer-events-none"
                  />
                  {/* Sparkles */}
                  <motion.div animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="absolute top-1 right-2 w-1.5 h-1.5 bg-pink-300 rounded-full pointer-events-none" />
                  <motion.div animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }} transition={{ repeat: Infinity, duration: 2, delay: 0.7 }} className="absolute bottom-2 left-1 w-2 h-2 bg-pink-200 rounded-full pointer-events-none" />
                  <motion.div animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }} transition={{ repeat: Infinity, duration: 1.8, delay: 1.2 }} className="absolute top-1/2 -right-1 w-1 h-1 bg-pink-100 rounded-full pointer-events-none" />
                  
                  <ChevronRight size={40} className="relative z-10 drop-shadow-md" />
                </button>
              </div>

              {/* Pagination Dots */}
              <div className="absolute bottom-12 flex gap-4 z-40 bg-black/20 px-6 py-3 rounded-full backdrop-blur-sm border border-white/10 shadow-lg">
                {storyParagraphs.map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-3 h-3 rounded-full transition-all duration-300 shadow-sm ${
                      i === currentCardIndex 
                        ? 'bg-[var(--color-peach-tan)] scale-125 border border-white' 
                        : 'bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>

              {/* Custom Confirm Modal */}
              <AnimatePresence>
                {showConfirmModal && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute bottom-20 right-6 w-64 bg-[#fffdfa] text-[var(--color-darkest-brown)] p-4 rounded-md shadow-xl border border-[var(--color-muted-rose)] z-50 pointer-events-auto"
                  >
                    <p className="font-handwriting text-xl leading-snug mb-3">
                      confirm to stop the butterfly? thats how you keep being around me in my life
                    </p>
                    <div className="flex justify-end gap-2 text-xs font-sans uppercase tracking-wider">
                      <button 
                        onClick={cancelStop} 
                        className="px-3 py-1.5 text-stone-500 hover:text-stone-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={confirmStop} 
                        className="px-3 py-1.5 bg-[var(--color-muted-rose)] text-white rounded hover:bg-[var(--color-brown)] transition-colors shadow-sm"
                      >
                        Yes
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Toggle Butterfly Button */}
              <button
                onClick={toggleButterfly}
                className="absolute bottom-6 right-6 z-50 text-xs font-sans tracking-widest uppercase bg-[var(--color-darkest-brown)] hover:bg-[var(--color-brown)] text-[var(--color-peach-tan)] px-4 py-2 rounded-full shadow-lg transition-colors border border-[var(--color-peach-tan)] pointer-events-auto"
              >
                {butterflyMoving ? "Stop the butterfly motion" : "Resume butterfly motion"}
              </button>
            </div>
          )}

          {step === 'final' && (
            <FinalScene key="final" onReset={resetStory} />
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
