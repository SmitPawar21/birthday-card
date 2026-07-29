import React, { useState } from 'react';
import Environment from '../components/Environment';
import AmbientEffects from '../components/AmbientEffects';
import StoryFlow from '../components/StoryFlow';

const Home = () => {
  const [progress, setProgress] = useState(0);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[var(--color-dark-teal)]">
      {/* Background Environment (Sky, Hills, Sun/Moon) */}
      <Environment />
      
      {/* Ambient Effects (Petals, Fireflies) */}
      <AmbientEffects progress={progress} />

      {/* Main Story Flow UI */}
      <StoryFlow progress={progress} setProgress={setProgress} />

      {/* Audio Player (Placeholder) - user to supply mp3 */}
      <audio id="ambient-audio" src="" loop />
    </main>
  );
}

export default Home;