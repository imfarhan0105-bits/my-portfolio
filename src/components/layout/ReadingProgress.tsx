"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      setPercentage(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 pointer-events-none mix-blend-multiply">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center justify-between">
        <div className="font-mono text-[9px] tracking-widest text-ink uppercase hidden sm:block bg-paper/90 px-2 py-0.5 border border-border">
          ISSUE 01 — VOL I
        </div>
        
        <div className="flex-1 mx-4 sm:mx-8 flex items-center gap-4 bg-paper/90 px-4 py-1.5 border border-border">
           <div className="h-[1px] flex-1 bg-border relative overflow-hidden">
             <motion.div 
               className="absolute inset-0 bg-ink origin-left"
               style={{ scaleX }}
             />
           </div>
           <div className="font-mono text-[9px] tracking-widest text-ink font-bold w-6 text-right">
             {percentage}%
           </div>
        </div>
        
        <div className="font-mono text-[9px] tracking-widest text-ink uppercase hidden sm:block bg-paper/90 px-2 py-0.5 border border-border">
          READING
        </div>
      </div>
    </div>
  );
}
