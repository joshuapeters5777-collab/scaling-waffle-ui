import { useEffect, useState } from 'react';

interface PerformanceLoaderProps {
  /** Force the loader into full viewport mode even if loaded conditionally */
  isGlobal?: boolean;
}

export default function PerformanceLoader({ isGlobal = true }: PerformanceLoaderProps) {
  const [progress, setProgress] = useState(0);

  // Simulate a high-end, non-blocking progressive stream on initialization
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) return 100;
        const diff = Math.random() * 15;
        return Math.min(oldProgress + diff, 98); // Cap right before completion frame
      });
    }, 120);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div 
      className={`${
        isGlobal ? 'fixed inset-0 z-[100]' : 'absolute inset-0 z-10'
      } bg-[#F8F7F4] flex flex-col items-center justify-center transition-opacity duration-500`}
    >
      {/* High-Performance Top-Edge Fluid Progress Line */}
      <div className="fixed top-0 left-0 w-full h-[2px] bg-[#EAE4D5]">
        <div 
          className="h-full bg-[#1E1E1E] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Minimalist Watermark Subsystem */}
      <div className="flex flex-col items-center space-y-4 animate-pulse">
        <h2 className="text-sm tracking-[0.3em] font-serif-editorial text-[#1E1E1E] uppercase">
          SCALING WAFFLES
        </h2>
        <span className="text-[10px] tracking-[0.2em] text-[#4A4A4A]/60 uppercase font-light">
          Loading Atelier Canvas...
        </span>
      </div>
    </div>
  );
}