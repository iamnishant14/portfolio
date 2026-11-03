"use client";

import { useEffect, useRef } from 'react';

export default function ScrollProgressIndicator() {
  const progressRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.offsetHeight;
      const winHeight = window.innerHeight;
      const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;
      
      if (progressRef.current) {
        progressRef.current.style.setProperty('--scroll-progress', `${scrollPercent}%`);
      }
    };

    // Initial update
    updateProgress();
    
    // Update on scroll
    window.addEventListener('scroll', updateProgress);
    
    return () => {
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-transparent">
      <div 
        ref={progressRef}
        className="h-full bg-accent transition-none"
        style={{ width: 'var(--scroll-progress, 0%)' }}
      />
    </div>
  );
}