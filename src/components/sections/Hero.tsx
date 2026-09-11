"use client";

import { motion } from "framer-motion";

export function Hero() {
  // Staggered reveal for the main headline
  const headlineWords = "MOHD FARHAN AKHTAR".split(' ');
  const wordVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.8, ease: "easeOut" as const }
    })
  };

  return (
    <section className="pt-0 relative mb-12">
      {/* Heavy rules mimicking a masthead separation */}
      <div className="w-full h-[3px] bg-ink mb-1" />
      <div className="w-full h-[1px] bg-ink mb-4 md:mb-8" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Newspaper Issue Metadata */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-3 border-y border-ink mb-8 md:mb-12 font-mono text-[9px] uppercase tracking-[0.25em] text-ink">
          <div className="flex w-full md:w-auto justify-between md:justify-start gap-4 mb-2 md:mb-0 md:border-r border-ink md:pr-6">
            <span>VOL. I — NO. 01</span>
            <span className="hidden md:inline">|</span>
            <span className="font-bold">GOA, INDIA</span>
          </div>
          <div className="text-muted tracking-widest text-center w-full md:w-auto">
            INTERACTIVE PUBLICATION
          </div>
          <div className="w-full md:w-auto text-justify md:text-right mt-2 md:mt-0 md:border-l border-ink md:pl-6 font-bold">
            SEPTEMBER 2026
          </div>
        </div>

        {/* Front Page Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-16 items-stretch">
          
          {/* Main Story (Lead) */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <div className="font-mono text-[9px] tracking-[0.3em] text-ink uppercase mb-6 flex items-center gap-4">
              <span className="bg-ink text-paper px-2 py-1 font-bold">LEAD STORY</span>
              <span className="text-muted line-through opacity-50">SECTION 01</span>
            </div>
            
            <h1 className="font-serif text-[4rem] sm:text-7xl md:text-[6.5rem] tracking-tighter leading-[0.85] text-ink mb-8">
              {headlineWords.map((word, i) => (
                <motion.span 
                  key={i} 
                  className="block hover:italic transition-all duration-300 cursor-default"
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariants}
                >
                  {word.toUpperCase()}
                </motion.span>
              ))}
            </h1>
            
            <div className="h-[2px] w-full bg-ink mb-6" />
            
            <motion.h2 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }}
              className="font-sans text-xl md:text-2xl lg:text-[28px] tracking-tight font-medium leading-[1.1] text-ink mb-8 uppercase max-w-2xl"
            >
              Engineering the intersection of intelligent systems, scalable software and digital sovereignty.
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8"
            >
              <div>
                <p className="text-ink font-serif text-[16px] leading-relaxed text-justify">
                  Currently pursuing an M.Sc. in Chemistry and a B.E. in Mechanical Engineering at BITS Pilani, Goa Campus. I build software and intelligent systems across full-stack engineering, AI and computer vision, Bitcoin and Web3, while contributing to open source and exploring problems that connect computation with the physical world.
                </p>
              </div>
              <div className="border-l-2 border-ink pl-6 flex flex-col justify-start">
                 <blockquote className="font-serif italic text-xl md:text-2xl text-ink leading-snug">
                   “The wealth of a man is his knowledge; his value is what he can do well.”
                 </blockquote>
                 <span className="font-mono text-[9px] tracking-widest text-muted uppercase mt-4">
                   — Ali ibn Abi Talib (AS)
                 </span>
              </div>
            </motion.div>
            
            {/* Roles metadata row */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 border-y border-border py-4 mt-auto"
            >
              <div className="group cursor-default">
                <div className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase mb-1 border-b border-border pb-1 group-hover:border-ink transition-colors">
                  FOCUS 01
                </div>
                <div className="font-sans font-bold text-[10px] uppercase text-ink leading-tight group-hover:text-accent transition-colors">
                  FULL-STACK ENGINEERING
                </div>
              </div>
              <div className="group cursor-default">
                <div className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase mb-1 border-b border-border pb-1 group-hover:border-ink transition-colors">
                  FOCUS 02
                </div>
                <div className="font-sans font-bold text-[10px] uppercase text-ink leading-tight group-hover:text-accent transition-colors">
                  BITCOIN & WEB3
                </div>
              </div>
              <div className="group cursor-default">
                <div className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase mb-1 border-b border-border pb-1 group-hover:border-ink transition-colors">
                  FOCUS 03
                </div>
                <div className="font-sans font-bold text-[10px] uppercase text-ink leading-tight group-hover:text-accent transition-colors">
                  AI / MACHINE LEARNING
                </div>
              </div>
              <div className="group cursor-default">
                <div className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase mb-1 border-b border-border pb-1 group-hover:border-ink transition-colors">
                  COLLEGE
                </div>
                <div className="font-sans font-bold text-[10px] uppercase text-ink leading-tight group-hover:text-accent transition-colors">
                  BITS PILANI, GOA CAMPUS
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Secondary Column / Editorial Portrait */}
          <div className="lg:col-span-5 flex flex-col justify-start h-full">
             <motion.div
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
               className="h-full flex flex-col"
             >
                <div className="font-mono text-[10px] tracking-[0.25em] text-ink font-bold uppercase mb-4 border-b-2 border-ink pb-2 flex justify-between">
                  <span>Field Photography</span>
                  <span className="text-muted">FIG. 01</span>
                </div>
                
                {/* Editorial Portrait Container */}
                <motion.div 
                  className="w-full relative border border-ink overflow-hidden bg-black/[0.02] flex-1"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <div className="w-full h-full relative">
                    <img 
                      src="/images/hero-portrait.jpg" 
                      alt="Mohd Farhan Akhtar"
                      className="absolute inset-0 w-full h-full object-cover mix-blend-multiply grayscale-[15%] contrast-[1.05]"
                      style={{ objectPosition: "center 20%" }}
                    />
                  </div>
                </motion.div>
                
                {/* Caption / Metadata */}
                <div className="mt-4 font-serif text-[13px] text-ink leading-relaxed border-b border-border pb-4">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-sans font-bold text-[10px] tracking-widest uppercase text-ink">Field Note / 01</span>
                  </div>
                  <span className="italic text-ink/80 block mt-2">
                    “A multidisciplinary engineering practice spanning software, intelligent systems, physical-world engineering, and open-source development.”
                  </span>
                </div>
             </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
