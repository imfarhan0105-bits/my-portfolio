"use client";

import { motion } from "framer-motion";

export function OpenSource() {
  return (
    <section id="opensource" className="py-20 md:py-32 border-t border-border relative bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink pb-2 mb-12">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[4rem] text-ink uppercase tracking-tighter leading-none mb-2 md:mb-0">
            Open Source
          </h2>
          <span className="font-mono text-[9px] tracking-[0.2em] text-ink font-bold uppercase">
            SECTION 05
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Editorial Introduction / Feature Column */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="font-mono text-[9px] tracking-[0.3em] text-ink uppercase mb-6 flex items-center gap-4">
              <span className="bg-ink text-paper px-2 py-1 font-bold">FIELD NOTES</span>
              <span className="text-muted line-through opacity-50">ARCHIVE</span>
            </div>
            
            <p className="font-serif text-[18px] leading-relaxed text-ink mb-6 text-justify">
              <span className="text-3xl float-left mr-2 leading-[0.7] mt-1 font-bold">A</span>
              n active open-source contributor working across highly distributed, public repositories.
            </p>
            <p className="font-sans text-[14px] leading-relaxed text-ink/90 text-justify mb-8">
              Open source is more than just code availability; it is the fundamental infrastructure of the modern web. My involvement spans from direct contributions to large-scale platforms to a broader interest in building, documenting, and learning from community-driven software ecosystems.
            </p>
          </div>

          {/* Repository Mentions */}
          <div className="lg:col-span-7 flex flex-col border-t border-ink lg:border-t-0">
            <div className="font-mono text-[10px] tracking-[0.25em] text-ink font-bold uppercase mb-4 border-b border-border pb-2 hidden lg:block">
              NOTABLE REPOSITORIES
            </div>
            
            <div className="flex flex-col">
              
              {/* Rocket.Chat */}
              <a 
                href="https://github.com/RocketChat/Rocket.Chat" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group py-8 border-b border-ink block transition-colors hover:bg-black/[0.02] px-4 -mx-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="font-serif text-3xl text-ink tracking-tight group-hover:italic transition-all duration-300">
                    Rocket.Chat
                  </h3>
                  <span className="font-mono text-[10px] tracking-widest text-ink/70 mt-2 md:mt-0 flex items-center gap-2">
                    COMMUNICATIONS PLATFORM <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
                <p className="font-sans text-[13px] text-ink/80 max-w-xl leading-relaxed">
                  Open-source contributions to the leading enterprise team collaboration and communication platform.
                </p>
              </a>

              {/* OpenStreetMap */}
              <a 
                href="https://github.com/openstreetmap" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group py-8 border-b border-ink block transition-colors hover:bg-black/[0.02] px-4 -mx-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="font-serif text-3xl text-ink tracking-tight group-hover:italic transition-all duration-300">
                    OpenStreetMap
                  </h3>
                  <span className="font-mono text-[10px] tracking-widest text-ink/70 mt-2 md:mt-0 flex items-center gap-2">
                    GEOSPATIAL DATA <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
                <p className="font-sans text-[13px] text-ink/80 max-w-xl leading-relaxed">
                  Contributions supporting the free, collaborative geographic database of the world.
                </p>
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
