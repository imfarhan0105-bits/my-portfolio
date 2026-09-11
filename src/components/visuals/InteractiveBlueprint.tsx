"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export function InteractiveBlueprint() {
  const [activeSystem, setActiveSystem] = useState<"INTELLIGENCE" | "SOFTWARE" | "PROTOCOLS" | null>(null);

  const systems = {
    SOFTWARE: { id: "SOFTWARE", label: "SCALABLE SOFTWARE", x: 100, y: 100, color: "var(--color-ink)", details: "High-throughput client architectures and distributed services." },
    INTELLIGENCE: { id: "INTELLIGENCE", label: "INTELLIGENT SYSTEMS", x: 300, y: 100, color: "var(--color-ink)", details: "Neural pipelines, computer vision, and predictive models." },
    PROTOCOLS: { id: "PROTOCOLS", label: "DIGITAL SOVEREIGNTY", x: 200, y: 250, color: "var(--color-ink)", details: "Decentralized consensus, Bitcoin primitives, and Web3 infrastructure." }
  };

  return (
    <div className="w-full h-full min-h-[450px] relative border border-ink p-4 flex flex-col bg-black/[0.02]">
      {/* Editorial Header for the Graphic */}
      <div className="flex justify-between items-start border-b border-ink pb-2 mb-4">
        <div className="font-mono text-[9px] uppercase tracking-[0.2em] font-bold text-ink">
          FIG. 01 — SYSTEM ARCHITECTURE
        </div>
        <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted text-right max-w-[120px]">
          INTERACTIVE SCHEMATIC. HOVER TO ISOLATE SUBSYSTEMS.
        </div>
      </div>

      <div className="flex-1 relative cursor-crosshair">
        <svg className="w-full h-full" viewBox="0 0 400 350" fill="none" stroke="currentColor">
          
          {/* Engineering Grid Background */}
          <g stroke="var(--color-border)" strokeWidth="0.5">
            {Array.from({ length: 21 }).map((_, i) => (
              <line key={`v-${i}`} x1={i * 20} y1="0" x2={i * 20} y2="350" />
            ))}
            {Array.from({ length: 18 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} />
            ))}
          </g>

          {/* Crosshairs & Registration Marks */}
          <g stroke="var(--color-ink)" strokeWidth="0.5" opacity="0.4">
            <path d="M 20 20 L 30 20 M 20 20 L 20 30" />
            <path d="M 380 20 L 370 20 M 380 20 L 380 30" />
            <path d="M 20 330 L 30 330 M 20 330 L 20 320" />
            <path d="M 380 330 L 370 330 M 380 330 L 380 320" />
            <circle cx="200" cy="175" r="150" strokeDasharray="2 4" />
            <circle cx="200" cy="175" r="100" strokeDasharray="1 6" />
          </g>

          {/* Connections / Topologies */}
          <g stroke="var(--color-ink)" strokeWidth="1">
            <motion.path 
              d="M 100 100 L 300 100 L 200 250 Z" 
              strokeDasharray="4 4"
              animate={{
                opacity: activeSystem ? 0.2 : 0.6
              }}
            />
            {/* Dynamic Active Path */}
            <AnimatePresence>
              {activeSystem === "SOFTWARE" && (
                <motion.path d="M 100 100 L 200 250 L 300 100" stroke="var(--color-accent)" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} exit={{ opacity: 0 }} />
              )}
              {activeSystem === "INTELLIGENCE" && (
                <motion.path d="M 300 100 L 100 100 L 200 250" stroke="var(--color-accent)" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} exit={{ opacity: 0 }} />
              )}
              {activeSystem === "PROTOCOLS" && (
                <motion.path d="M 200 250 L 100 100 L 300 100" stroke="var(--color-accent)" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} exit={{ opacity: 0 }} />
              )}
            </AnimatePresence>
          </g>

          {/* Interactive Nodes */}
          {Object.values(systems).map((sys) => {
            const isActive = activeSystem === sys.id;
            const isDimmed = activeSystem && activeSystem !== sys.id;
            
            return (
              <g 
                key={sys.id}
                onMouseEnter={() => setActiveSystem(sys.id as any)}
                onMouseLeave={() => setActiveSystem(null)}
                className="transition-all duration-300"
                style={{ opacity: isDimmed ? 0.3 : 1 }}
              >
                {/* Node Outer Ring */}
                <motion.circle 
                  cx={sys.x} cy={sys.y} r="25" 
                  stroke={isActive ? "var(--color-accent)" : "var(--color-ink)"} 
                  strokeWidth="1" fill="var(--color-paper)" 
                />
                <motion.circle 
                  cx={sys.x} cy={sys.y} r="18" 
                  stroke={isActive ? "var(--color-accent)" : "var(--color-ink)"} 
                  strokeWidth="0.5" strokeDasharray="2 2" fill="none"
                  animate={isActive ? { rotate: 90 } : { rotate: 0 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  style={{ originX: `${sys.x}px`, originY: `${sys.y}px` }}
                />
                
                {/* Node Core */}
                <circle cx={sys.x} cy={sys.y} r="4" fill={isActive ? "var(--color-accent)" : "var(--color-ink)"} />
                
                {/* Technical Coordinates */}
                <text x={sys.x + 30} y={sys.y - 15} className={`font-mono text-[6px] tracking-widest ${isActive ? "fill-accent" : "fill-ink"}`}>
                  AX: {sys.x}.00 / Y: {sys.y}.00
                </text>
                
                {/* Label */}
                <text 
                  x={sys.x} y={sys.y + 40} 
                  textAnchor="middle" 
                  className={`font-mono text-[8px] tracking-[0.2em] font-bold ${isActive ? "fill-accent" : "fill-ink"}`}
                >
                  {sys.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Dynamic Annotation Box */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-ink bg-paper/90 backdrop-blur-sm min-h-[80px]">
          <AnimatePresence mode="wait">
            {activeSystem ? (
              <motion.div 
                key={activeSystem}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex flex-col"
              >
                <span className="font-mono text-[9px] tracking-[0.2em] text-accent font-bold mb-1">
                  SYS_REF: {activeSystem}
                </span>
                <span className="font-serif text-[13px] leading-snug text-ink">
                  {systems[activeSystem].details}
                </span>
              </motion.div>
            ) : (
              <motion.div 
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col justify-center h-full"
              >
                <span className="font-mono text-[9px] tracking-[0.2em] text-muted italic">
                  Awaiting subsystem isolation...
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
