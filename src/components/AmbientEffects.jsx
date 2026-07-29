import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const generateParticles = (count, type) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${type}-${i}`,
    x: Math.random() * 100, // vw
    delay: Math.random() * 5,
    duration: 5 + Math.random() * 5,
    size: Math.random() * 10 + 5, // px
  }));
};

export default function AmbientEffects({ progress }) {
  const [petals, setPetals] = useState([]);
  const [fireflies, setFireflies] = useState([]);

  useEffect(() => {
    // Base amount + increase based on progress
    const petalCount = 10 + Math.floor(progress * 20);
    setPetals(generateParticles(petalCount, 'petal'));

    // Fireflies only appear later in the story (progress > 0.5)
    if (progress > 0.5) {
      const fireflyCount = Math.floor((progress - 0.5) * 40);
      setFireflies(generateParticles(fireflyCount, 'firefly'));
    } else {
      setFireflies([]);
    }
  }, [progress]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Petals */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-[var(--color-peach-tan)] opacity-60"
          style={{
            left: `${p.x}vw`,
            bottom: '-10vh',
            width: `${p.size}px`,
            height: `${p.size * 0.8}px`,
            borderRadius: '50% 0 50% 50%',
            animation: `floatUp ${p.duration}s linear infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* Fireflies */}
      {fireflies.map((f) => (
        <div
          key={f.id}
          className="absolute rounded-full bg-yellow-200 animate-twinkle"
          style={{
            left: `${f.x}vw`,
            bottom: `${20 + Math.random() * 50}vh`, // float around mid-screen
            width: '4px',
            height: '4px',
            boxShadow: '0 0 8px 2px rgba(253, 224, 71, 0.8)',
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
