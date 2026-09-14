"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const achievements = [

  {
    id: "01",
    title: "Codeforces",
    subtitle: "RATING 1100",
    description: "Active competitive programming profile with a current rating of 1100. Continuously refining algorithmic thinking and data structure optimization.",
    category: "PROGRAMMING"
  },

  {
    id: "02",
    title: "BITS Pilani",
    subtitle: "ADMISSION VIA BITSAT",
    description: "Secured a seat at BITS Pilani, an institution renowned for its *merit-only policy* and a brutal acceptance rate of less than 1.5%, statistically more selective than most Ivy League universities.",
    category: "ACADEMIC"
  },
  {
    id: "03",
    title: "Elite Competitive Standing",
    subtitle: "CLEARED INDIA'S MOST DIFFICULT TECHNICAL FILTERS",
    description: "Successfully navigated India’s most rigorous technical filters, including JEE Mains, JEE Advanced, ComedK, IAT and NTSE Stage 1, demonstrating top-tier analytical depth and persistence.",
    category: "ACADEMIC"
  },
  {
    id: "04",
    title: "Multiple Medals",
    subtitle: "MATHEMATICS & SCIENCE",
    description: "Recognized at city and state levels across various Mathematics and Science competitions with Gold and Silver medals.",
    category: "COMPETITION"
  },
    {
    id: "05",
    title: "All India Rank 3",
    subtitle: "NATIONAL-LEVEL OLYMPIAD",
    description: "Secured the 3rd rank nationally in a competitive national-level Olympiad, demonstrating rigorous early mathematical and analytical problem-solving capabilities.",
    category: "COMPETITION"
  },
  
];

export function Achievements() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="achievements" className="py-20 md:py-32 border-t border-border relative bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink pb-2 mb-12">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[4rem] text-ink uppercase tracking-tighter leading-none mb-2 md:mb-0">
            Record of Distinctions
          </h2>
          <span className="font-mono text-[9px] tracking-[0.2em] text-ink font-bold uppercase">
            SECTION 06
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Editorial Introduction */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <div className="font-mono text-[9px] tracking-[0.3em] text-ink uppercase mb-6 flex items-center gap-4">
              <span className="bg-ink text-paper px-2 py-1 font-bold">THE ARCHIVE</span>
            </div>
            
            <p className="font-serif text-[18px] leading-relaxed text-ink mb-6 text-justify">
              <span className="text-3xl float-left mr-2 leading-[0.7] mt-1 font-bold">L</span>
              ong before software became the primary medium, rigorous problem solving was the established baseline. 
            </p>
            <p className="font-sans text-[14px] leading-relaxed text-ink/90 text-justify border-l border-ink pl-4 mb-8">
              This is a documented record of the examinations, programming contests, and academic milestones that shaped the foundation of my engineering methodology.
            </p>

            {/* Decorative element resembling a newspaper index */}
            <div className="hidden lg:block border border-border p-4 bg-black/[0.01]">
              <div className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase mb-3 border-b border-border pb-2">
                INDEX METADATA
              </div>
              <ul className="space-y-2">
                {achievements.map((item) => (
                  <li key={`idx-${item.id}`} className="flex justify-between font-mono text-[9px] uppercase tracking-widest text-ink">
                    <span>REF. {item.id}</span>
                    <span className="text-muted">{item.category}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The Achievements Ledger */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="w-full border-t border-ink" />
            
            {achievements.map((item, index) => {
              const isHovered = hoveredId === item.id;
              const isDimmed = hoveredId !== null && hoveredId !== item.id;
              
              return (
                <motion.div 
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative border-b border-ink py-6 md:py-8 cursor-default transition-opacity duration-300"
                  style={{ opacity: isDimmed ? 0.3 : 1 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 relative z-10">
                    
                    {/* Number & Category */}
                    <div className="md:col-span-3 flex md:flex-col justify-between md:justify-start items-baseline md:items-start border-b md:border-b-0 border-border md:border-r pb-3 md:pb-0 md:pr-4">
                      <span className="font-mono text-[10px] md:text-[12px] tracking-widest text-ink font-bold">
                        {item.id}
                      </span>
                      <span className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase mt-0 md:mt-2 transition-colors duration-300 group-hover:text-accent">
                        {item.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-9 flex flex-col">
                      <div className="flex flex-col mb-3">
                        <h3 className="font-serif text-2xl md:text-3xl text-ink uppercase tracking-tight leading-none mb-1 group-hover:italic transition-all duration-300">
                          {item.title}
                        </h3>
                        <h4 className="font-sans font-bold text-[10px] md:text-[11px] tracking-[0.15em] text-ink uppercase">
                          {item.subtitle}
                        </h4>
                      </div>
                      
                      <div className="grid grid-rows-[1fr] md:grid-rows-[0fr] group-hover:md:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                        <div className="overflow-hidden">
                          <p className="font-serif text-[15px] leading-relaxed text-ink/80 pt-3 border-t border-border mt-1 text-justify">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Subtle hover background sweep */}
                  <div className="absolute inset-0 bg-black/[0.02] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out -z-0" />
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
