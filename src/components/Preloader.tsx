import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Check } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDismissing, setIsDismissing] = useState(false);

  useEffect(() => {
    // 1.3 seconds load sequence
    const duration = 1300; 
    const intervalTime = 16; 
    const steps = duration / intervalTime;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      const t = stepCount / steps;
      // Exponential curve for rapid acceleration
      const nextProgress = Math.min(100, Math.pow(t, 1.5) * 100);
      
      setProgress(nextProgress);

      if (stepCount >= steps) {
        clearInterval(timer);
        setProgress(100);
        setTimeout(() => {
          setIsDismissing(true);
          setTimeout(onComplete, 500); 
        }, 200);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setIsDismissing(true);
    setTimeout(onComplete, 300);
  };

  return (
    <AnimatePresence>
      {!isDismissing && (
        <motion.div
          className="fixed inset-0 z-[99999] bg-[#020202] flex flex-col items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: [1, 1, 0], 
            scale: [1, 1.06, 0.94],
            filter: ["brightness(1) blur(0px)", "brightness(2.5) blur(1.5px)", "brightness(0) blur(10px)"],
            transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] } 
          }}
        >
          {/* Cyber Dashboard Grid with Exit Zoom */}
          <motion.div 
            className="absolute inset-0 bg-[linear-gradient(to_right,#09090a_1px,transparent_1px),linear-gradient(to_bottom,#09090a_1px,transparent_1px)] bg-[size:30px_30px] opacity-50 pointer-events-none"
            exit={{ scale: 1.4, opacity: 0, transition: { duration: 0.5, ease: "easeOut" } }}
          />
          
          {/* Moving Scanline Sweep */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#c0f20c]/[0.022] to-transparent h-[150%] w-full animate-[scan_2.5s_linear_infinite] pointer-events-none" />
          
          {/* Glowing Radial Background Core */}
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial-gradient from-[#c0f20c]/[0.045] via-transparent to-transparent pointer-events-none"
            animate={{ 
              scale: [1, 1.08, 1],
              opacity: [0.8, 1, 0.8],
              transition: { repeat: Infinity, duration: 4, ease: "easeInOut" }
            }}
          />

          {/* Cinematic Floating Micro-Particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-[#c0f20c]/20"
                initial={{
                  x: Math.random() * 100 + "%",
                  y: Math.random() * 100 + "%",
                  opacity: Math.random() * 0.4 + 0.1,
                  scale: Math.random() * 0.5 + 0.5
                }}
                animate={{
                  y: ["105%", "-5%"],
                  x: ["0%", (Math.random() > 0.5 ? "20%" : "-20%")],
                  transition: {
                    duration: Math.random() * 6 + 4,
                    repeat: Infinity,
                    ease: "linear"
                  }
                }}
              />
            ))}
          </div>

          {/* Absolute Outer Dashboard Frame elements */}
          <div className="absolute top-6 left-8 flex items-center gap-2 text-neutral-600 font-mono text-[9px] tracking-[0.25em] uppercase select-none">
            <Cpu className="w-3.5 h-3.5 text-[#c0f20c]/30" />
            <span>ELITE TI // BOOT CODENAME: ATELIER</span>
          </div>

          <div className="absolute bottom-6 left-8 text-neutral-600 font-mono text-[8px] tracking-[0.3em] uppercase select-none">
            <span>TOKYO ATELIER • CHICAGO HQ • BANGKOK STUDIO</span>
          </div>

          {/* Skip CTA */}
          <button
            onClick={handleSkip}
            className="absolute top-6 right-8 px-3 py-1 bg-neutral-950/60 hover:bg-neutral-900/80 border border-neutral-900 hover:border-[#c0f20c]/40 rounded-[2px] text-neutral-500 hover:text-white font-mono text-[9px] tracking-widest transition-all duration-300 z-10 uppercase flex items-center gap-1.5"
          >
            <span>Skip sequence</span>
            <Check className="w-3 h-3 text-[#c0f20c]" />
          </button>

          {/* Core Preloader Hub */}
          <div className="relative z-10 flex flex-col items-center max-w-[600px] w-full px-6">
            
            {/* 1. Cinematic Glowing Logo Showcase */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, filter: "brightness(0) blur(10px)" }}
              animate={{ 
                scale: [0.97, 1.03, 1], 
                opacity: 1,
                filter: ["brightness(0.3) blur(5px)", "brightness(2) blur(1px)", "brightness(1) blur(0px)"],
                transition: { 
                  duration: 0.9, 
                  ease: [0.25, 1, 0.5, 1] 
                } 
              }}
              className="relative"
            >
              {/* Backlight Aura */}
              <div 
                className="absolute inset-0 bg-[#c0f20c]/30 rounded-full blur-[50px] transition-all duration-300 transform -translate-y-1"
                style={{
                  opacity: 0.2 + (progress / 100) * 0.7,
                  scale: 0.8 + (progress / 100) * 0.5
                }}
              />
              
              <img 
                src="/images/logo-white-green.png" 
                alt="Elite Ti Logo" 
                className="h-20 md:h-24 w-auto object-contain relative z-10 drop-shadow-[0_0_25px_rgba(192,242,12,0.2)]"
              />
            </motion.div>

            {/* 2. Sleek Loading Progress Bar */}
            <div className="w-48 mt-12 h-[1px] bg-neutral-900/60 relative overflow-hidden rounded-full">
              <div 
                className="absolute top-0 left-0 h-full bg-[#c0f20c] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* 3. Subtitle JDM Tech Label */}
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-4 font-mono text-[8px] tracking-[0.4em] text-neutral-400 uppercase select-none text-center"
            >
              Autoclave carbon composite systems
            </motion.span>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
