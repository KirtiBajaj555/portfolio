// components/shared/SectionTitle.js
import React from 'react';

export const SectionTitle = ({ children, isVisible }) => (
  <div className="text-center mb-16">
    <div className="relative inline-block">
      <h2 
        className={`text-5xl lg:text-7xl font-light tracking-widest text-black transition-all duration-1200 ease-out transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          letterSpacing: '0.15em',
        }}
      >
        {children}
      </h2>
      
      <div 
        className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-px bg-black transition-all duration-1000 delay-400 ${
          isVisible ? 'w-20' : 'w-0'
        }`}
      />
      
      <div className={`flex justify-center mt-6 space-x-2 transition-all duration-800 delay-600 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}>
        <div className="w-1 h-1 bg-black rounded-full" />
        <div className="w-1 h-1 bg-black rounded-full" />
        <div className="w-1 h-1 bg-black rounded-full" />
      </div>
    </div>
  </div>
);