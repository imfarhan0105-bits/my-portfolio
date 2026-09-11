"use client";

const engineeringAreas = [
  {
    id: "BUILD",
    title: "BUILD",
    desc: "Turning ideas into working software and usable systems, from industrial applications to tools designed around real-world problems."
  },
  {
    id: "UNDERSTAND",
    title: "UNDERSTAND",
    desc: "Breaking complex problems down to their underlying mechanisms — whether the system is software, a manufacturing process, a computer-vision pipeline, or a protocol."
  },
  {
    id: "EXPLORE",
    title: "EXPLORE",
    desc: "Following questions across AI, Bitcoin, engineering, science, and open source rather than restricting curiosity to a single technical domain."
  },
  {
    id: "CONNECT",
    title: "CONNECT",
    desc: "Looking for useful intersections between disciplines, and using one field to change how I approach another."
  }
];

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 border-t-[4px] border-ink relative bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Header */}
        <div className="border-b-2 border-ink pb-2 mb-12 flex flex-col md:flex-row items-start md:items-end justify-between">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[4rem] text-ink uppercase tracking-tighter leading-none mb-4 md:mb-0">
            WHO IS BUILDING THIS?
          </h2>
          <div className="flex gap-4 items-end">
            <span className="font-mono text-[9px] tracking-[0.2em] text-ink uppercase border border-ink px-2 py-1 font-bold">
              SECTION 02
            </span>
            <span className="font-mono text-[9px] tracking-[0.2em] text-muted uppercase hidden sm:block mb-1">
              EDITORIAL FEATURE
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Main Article & Matrix (Left) */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col">
            
            <div className="flex flex-col mb-12">
              <p className="font-serif text-[18px] leading-relaxed text-ink mb-6 text-justify">
                <span className="text-[72px] float-left mr-4 mt-1 leading-[0.8] text-ink font-normal">I</span>
                like working where disciplines stop behaving like silos. Software gives me a way to build. Mechanical engineering gives me a way to understand physical systems. Chemistry offers another lens for understanding matter, transformation, and behaviour. I find the interesting part in the connections between them.
              </p>
              <p className="font-serif text-[16px] leading-relaxed text-ink text-justify mb-6">
                That curiosity tends to determine what I build. I have worked on industrial software for manufacturing environments, computer-vision systems that interpret activity in the physical world, tools that examine Bitcoin at the protocol level, and AI applications built around practical information needs. These projects may look unrelated on the surface, but they share the same instinct: understand the system underneath, then build something useful around it.
              </p>
              <p className="font-serif text-[16px] leading-relaxed text-ink text-justify mb-6">
                Open source has become part of that process as well. Contributing to real repositories means working with unfamiliar code, existing conventions, other people's decisions, and the constraints of software that has to work beyond a single machine. It is one of the ways I continue to learn how things are actually built.
              </p>
              <p className="font-serif text-[16px] leading-relaxed text-ink text-justify">
                I am less interested in collecting technologies than in understanding systems well enough to build something useful with them.
              </p>
            </div>

            {/* Technical Focus Box */}
            <div className="border border-ink p-8 flex flex-col justify-center items-center bg-black/[0.01]">
              <div className="w-full font-mono text-[9px] tracking-[0.2em] text-ink uppercase border-b border-border pb-3 mb-10 flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between">
                <span className="font-bold">TECHNICAL FOCUS</span>
                <span className="text-ink">ACTIVE: CROSS-DISCIPLINARY</span>
              </div>
              
              <div className="flex-1 flex flex-col items-center justify-center text-center w-full pb-4">
                <h3 className="font-serif text-3xl md:text-4xl text-ink uppercase tracking-tight leading-tight mb-8">
                  SOFTWARE <span className="opacity-40 mx-3 text-2xl md:text-3xl align-middle">×</span> INTELLIGENT SYSTEMS
                </h3>
                <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-ink/70 leading-relaxed max-w-md">
                  AI / COMPUTER VISION · BITCOIN / WEB3 ·<br/>
                  INDUSTRIAL SYSTEMS · OPEN SOURCE
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Engineering Index) */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col">
            <div className="font-mono text-[10px] tracking-[0.25em] text-ink font-bold uppercase mb-8 border-b-2 border-ink pb-2">
              ENGINEERING INDEX
            </div>
            
            <div className="flex flex-col border-b border-border">
              {engineeringAreas.map((area, i) => (
                <div 
                  key={area.id}
                  className="border-t border-border py-6 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-sans font-bold text-[12px] tracking-[0.15em] uppercase text-ink group-hover:text-accent transition-colors duration-300">
                      {area.title}
                    </h3>
                    <span className="font-mono text-[9px] tracking-widest text-ink font-bold">
                      REF. 0{i+1}
                    </span>
                  </div>
                  <p className="font-serif text-[15px] leading-relaxed text-ink/90 text-justify">
                    {area.desc}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mt-10 border-l-2 border-ink pl-5 py-1">
              <span className="font-mono text-[9px] text-ink tracking-[0.2em] uppercase block mb-3 font-bold">
                EDITORIAL NOTE
              </span>
              <span className="font-serif italic text-[16px] md:text-[17px] text-ink leading-relaxed block">
                “The interesting problems are rarely confined to one discipline.”
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
