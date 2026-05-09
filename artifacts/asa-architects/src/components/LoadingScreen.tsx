import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    const duration = 2500;
    const startTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      
      setProgress(newProgress);
      
      if (elapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          onComplete();
          document.body.style.overflow = '';
        }, 300);
      }
    };
    
    requestAnimationFrame(animate);
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      >
        {/* Animated architectural lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
          <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.path 
              d="M200 50L350 150V300L200 350L50 300V150L200 50Z" 
              stroke="hsl(var(--primary))" 
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <motion.path 
              d="M200 50V350M50 150L350 300M50 300L350 150" 
              stroke="hsl(var(--primary))" 
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut", delay: 0.2 }}
            />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="overflow-hidden flex space-x-1">
            {["A", "S", "A"].map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: i * 0.2 + 0.5, ease: [0.33, 1, 0.68, 1] }}
                className="font-serif text-7xl md:text-8xl text-primary font-light tracking-widest"
              >
                {letter}
              </motion.span>
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0, letterSpacing: "0px" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 1.5, delay: 1 }}
            className="mt-6 text-muted-foreground text-[10px] md:text-xs tracking-[0.2em]"
          >
            ARCHITECTS & DESIGNERS
          </motion.div>
        </div>

        <div className="absolute bottom-20 w-48 h-[1px] bg-white/10 overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
