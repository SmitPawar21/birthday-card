import React from 'react';

export default function Environment() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Static Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/bg.png')" }}
      />
      {/* Optional Overlay to help text readability, using one of the palette colors */}
      <div className="absolute inset-0 bg-[#0F3040] opacity-20" />
    </div>
  );
}
