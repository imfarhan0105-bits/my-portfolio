"use client";

import { motion } from "framer-motion";
import React from "react";

const OeeSvg = () => (
  <svg className="w-full h-full text-ink" viewBox="0 0 800 400" fill="none" stroke="currentColor">
    {/* Factory Floor Grid */}
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
    </pattern>
    <rect width="800" height="400" fill="url(#grid)" />
    
    {/* Machines */}
    <g strokeWidth="1.5">
      <rect x="100" y="80" width="120" height="80" fill="currentColor" fillOpacity="0.05" />
      <text x="110" y="105" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none">CNC-01</text>
      <path d="M110 120 h40 M110 135 h80" strokeOpacity="0.5"/>
      <circle cx="200" cy="100" r="4" fill="currentColor" />

      <rect x="350" y="120" width="140" height="90" fill="currentColor" fillOpacity="0.05" />
      <text x="360" y="145" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none">VMC-03</text>
      <path d="M360 160 h40 M360 175 h100" strokeOpacity="0.5"/>
      <circle cx="470" cy="140" r="4" fill="currentColor" />
      
      <rect x="150" y="240" width="160" height="100" fill="currentColor" fillOpacity="0.05" />
      <text x="160" y="265" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none">FORGE-X</text>
      <path d="M160 280 h60 M160 295 h120" strokeOpacity="0.5"/>
      <circle cx="290" cy="260" r="4" fill="currentColor" />
    </g>

    {/* Data Streams */}
    <g strokeWidth="1" strokeOpacity="0.4" strokeDasharray="4 4">
      <path d="M220 120 L350 165" />
      <path d="M310 290 L420 210" />
      <path d="M490 165 L600 120" />
    </g>

    {/* Live OEE Metrics Overlay */}
    <g strokeWidth="1.5">
      <rect x="580" y="60" width="180" height="260" fill="#f6f5f0" stroke="currentColor" />
      <text x="600" y="90" fontSize="14" fontFamily="monospace" fill="currentColor" stroke="none" fontWeight="bold">OEE METRICS</text>
      <line x1="580" y1="105" x2="760" y2="105" stroke="currentColor" />
      
      <text x="600" y="140" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none">AVAILABILITY: 92%</text>
      <rect x="600" y="150" width="140" height="4" fill="currentColor" fillOpacity="0.2" stroke="none" />
      <rect x="600" y="150" width="128" height="4" fill="currentColor" stroke="none" />
      
      <text x="600" y="190" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none">PERFORMANCE: 87%</text>
      <rect x="600" y="200" width="140" height="4" fill="currentColor" fillOpacity="0.2" stroke="none" />
      <rect x="600" y="200" width="121" height="4" fill="currentColor" stroke="none" />
      
      <text x="600" y="240" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none">QUALITY: 99%</text>
      <rect x="600" y="250" width="140" height="4" fill="currentColor" fillOpacity="0.2" stroke="none" />
      <rect x="600" y="250" width="138" height="4" fill="currentColor" stroke="none" />

      <text x="600" y="295" fontSize="24" fontFamily="serif" fill="currentColor" stroke="none">OEE: 79.2%</text>
    </g>
  </svg>
);

const CellMonitorSvg = () => (
  <svg className="w-full h-full text-ink" viewBox="0 0 600 400" fill="none" stroke="currentColor">
    {/* Frame */}
    <rect x="40" y="40" width="520" height="320" strokeWidth="2" />
    <text x="50" y="60" fontSize="10" fontFamily="monospace" fill="currentColor" stroke="none">CAM_02 // LIVE FEED</text>
    <line x1="40" y1="70" x2="560" y2="70" strokeWidth="1" strokeOpacity="0.5" />

    {/* Zones */}
    <rect x="80" y="120" width="180" height="200" strokeWidth="1" strokeDasharray="5 5" fill="currentColor" fillOpacity="0.02" />
    <text x="90" y="140" fontSize="10" fontFamily="monospace" fill="currentColor" stroke="none">ZONE: CNC_OPERATION</text>
    
    <rect x="320" y="160" width="160" height="120" strokeWidth="1" strokeDasharray="5 5" fill="currentColor" fillOpacity="0.02" />
    <text x="330" y="180" fontSize="10" fontFamily="monospace" fill="currentColor" stroke="none">ZONE: QUALITY_CHECK</text>

    {/* Operator bounding box and track */}
    <rect x="150" y="180" width="60" height="120" strokeWidth="1.5" />
    <text x="150" y="175" fontSize="9" fontFamily="monospace" fill="currentColor" stroke="none">ID:42 [PERSON: 0.98]</text>
    
    <circle cx="180" cy="240" r="3" fill="currentColor" />
    <circle cx="230" cy="220" r="2" fill="currentColor" fillOpacity="0.5" />
    <circle cx="280" cy="210" r="2" fill="currentColor" fillOpacity="0.3" />
    <circle cx="340" cy="220" r="2" fill="currentColor" fillOpacity="0.1" />
    <path d="M180 240 Q 250 200 340 220" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="4 4" />

    {/* Activity label */}
    <rect x="420" y="320" width="120" height="25" fill="currentColor" stroke="none" />
    <text x="430" y="337" fontSize="10" fontFamily="monospace" fill="#f6f5f0" stroke="none" fontWeight="bold">STATUS: INTERACTING</text>
  </svg>
);

const BtcDecoderSvg = () => (
  <svg className="w-full h-full text-ink" viewBox="0 0 600 400" fill="none" stroke="currentColor">
    {/* Raw Hex */}
    <rect x="40" y="40" width="520" height="40" strokeWidth="1" fill="currentColor" fillOpacity="0.05" />
    <text x="50" y="64" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none" letterSpacing="2">02000000018f...4e02000000</text>
    <line x1="300" y1="80" x2="300" y2="120" strokeWidth="1.5" />
    <polygon points="295,110 305,110 300,120" fill="currentColor" stroke="none" />

    {/* Parser Nodes */}
    <g strokeWidth="1.5" fontFamily="monospace" fontSize="11">
      <rect x="250" y="120" width="100" height="40" />
      <text x="270" y="145" fill="currentColor" stroke="none">VERSION</text>
      
      <path d="M300 160 v30" />
      <path d="M150 190 h300" />
      
      {/* Branches */}
      <path d="M150 190 v30" />
      <rect x="100" y="220" width="100" height="40" />
      <text x="125" y="245" fill="currentColor" stroke="none">INPUTS</text>
      
      <path d="M300 190 v30" />
      <rect x="250" y="220" width="100" height="40" />
      <text x="270" y="245" fill="currentColor" stroke="none">SCRIPTS</text>

      <path d="M450 190 v30" />
      <rect x="400" y="220" width="100" height="40" />
      <text x="420" y="245" fill="currentColor" stroke="none">OUTPUTS</text>

      <path d="M150 260 v30" />
      <path d="M300 260 v30" />
      <path d="M450 260 v30" />
      <path d="M150 290 h300" />
      <path d="M300 290 v30" />
      <polygon points="295,310 305,310 300,320" fill="currentColor" stroke="none" />

      <rect x="230" y="320" width="140" height="40" fill="currentColor" />
      <text x="250" y="345" fill="#f6f5f0" stroke="none" fontWeight="bold" letterSpacing="1">TXID GENERATED</text>
    </g>
  </svg>
);

const FiveSSvg = () => (
  <svg className="w-full h-full text-ink" viewBox="0 0 500 400" fill="none" stroke="currentColor">
    <rect x="50" y="50" width="180" height="120" strokeWidth="1.5" />
    <text x="70" y="80" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none" fontWeight="bold">ZONE AUDIT: A2</text>
    <line x1="70" y1="100" x2="210" y2="100" strokeWidth="1" strokeOpacity="0.3" />
    <rect x="70" y="120" width="12" height="12" fill="currentColor" stroke="none" />
    <text x="95" y="130" fontSize="10" fontFamily="monospace" fill="currentColor" stroke="none">SORT</text>
    <rect x="70" y="140" width="12" height="12" fill="none" strokeWidth="1" />
    <text x="95" y="150" fontSize="10" fontFamily="monospace" fill="currentColor" stroke="none">SET IN ORDER</text>
    
    <rect x="270" y="120" width="180" height="220" strokeWidth="1.5" fill="currentColor" fillOpacity="0.02" />
    <text x="290" y="150" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none" fontWeight="bold">LEADERSHIP</text>
    <line x1="290" y1="170" x2="430" y2="170" strokeWidth="1" strokeOpacity="0.3" />
    <circle cx="310" cy="210" r="15" />
    <path d="M335 205 h80 M335 215 h50" strokeOpacity="0.5" />
    <circle cx="310" cy="260" r="15" />
    <path d="M335 255 h80 M335 265 h50" strokeOpacity="0.5" />
    <circle cx="310" cy="310" r="15" />
    <path d="M335 305 h80 M335 315 h50" strokeOpacity="0.5" />

    <path d="M140 170 v90 h90" strokeWidth="1" strokeDasharray="4 4" />
    <polygon points="220,255 230,260 220,265" fill="currentColor" stroke="none" />
  </svg>
);

const ClowderSvg = () => (
  <svg className="w-full h-full text-ink" viewBox="0 0 500 400" fill="none" stroke="currentColor">
    {/* UI Shell */}
    <rect x="100" y="60" width="300" height="280" strokeWidth="1.5" rx="8" />
    <line x1="100" y1="100" x2="400" y2="100" strokeWidth="1.5" />
    <text x="120" y="85" fontSize="12" fontFamily="monospace" fill="currentColor" stroke="none" fontWeight="bold">BITS CLOWDER // PHI-3</text>
    
    {/* Chat bubbles */}
    <rect x="120" y="130" width="160" height="40" strokeWidth="1" rx="4" fill="currentColor" fillOpacity="0.05" />
    <path d="M130 145 h100 M130 155 h60" strokeOpacity="0.5" />
    
    <rect x="220" y="190" width="160" height="60" strokeWidth="1" rx="4" />
    <path d="M230 210 h140 M230 225 h140 M230 240 h80" strokeOpacity="0.5" />
    
    {/* Cat icon / Model Node */}
    <circle cx="390" cy="220" r="16" fill="currentColor" />
    <path d="M382 210 L386 200 L390 208 L394 200 L398 210" stroke="#f6f5f0" fill="none" strokeWidth="1.5" />
    
    {/* Input bar */}
    <rect x="120" y="290" width="260" height="30" strokeWidth="1" rx="4" fill="currentColor" fillOpacity="0.02" />
    <text x="130" y="310" fontSize="10" fontFamily="monospace" fill="currentColor" stroke="none" opacity="0.5">Query campus data...</text>
  </svg>
);

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 border-t border-border relative bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink pb-2 mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[4rem] text-ink uppercase tracking-tighter leading-none mb-2 md:mb-0">
            The Project Desk
          </h2>
          <span className="font-mono text-[9px] tracking-[0.2em] text-ink font-bold uppercase">
            SECTION 04
          </span>
        </div>
        
        {/* Projects Layout */}
        <div className="flex flex-col gap-24">
          
          {/* 01: OEE COMMAND CENTER (Dominant Feature) */}
          <div className="group border-b border-ink/30 pb-16">
             {/* Large Header */}
             <div className="flex flex-col lg:flex-row justify-between items-baseline mb-8">
                <div className="flex flex-col">
                   <div className="font-mono text-[10px] tracking-[0.3em] text-ink uppercase mb-2">01 — INDUSTRIAL SOFTWARE · MANUFACTURING · FULL-STACK</div>
                   <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink uppercase tracking-tight leading-none group-hover:italic transition-all duration-300">
                     OEE Command Center
                   </h3>
                </div>
                <div className="flex flex-wrap gap-4 mt-6 lg:mt-0 font-mono text-[9px] tracking-[0.2em] uppercase font-bold">
                   <a href="https://github.com/imfarhan0105-bits/OEE-Command_Center" target="_blank" rel="noopener noreferrer" className="hover:text-accent border border-ink px-4 py-2 hover:border-accent transition-colors">GITHUB →</a>
                   <a href="https://oee-command-center.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:bg-ink hover:text-paper border border-ink px-4 py-2 bg-ink text-paper transition-colors">LIVE DEMO →</a>
                </div>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
               {/* Editorial Content */}
               <div className="lg:col-span-5 flex flex-col h-full">
                 <p className="font-serif text-[16px] lg:text-[17px] leading-relaxed text-ink/90 text-justify mb-6">
                   <span className="text-4xl float-left mr-2 leading-[0.7] mt-1 font-bold">A</span>
                   digital manufacturing observation system built during my internship at Ramco Steels, designed to centralize factory-floor visibility and digitize Overall Equipment Effectiveness (OEE).
                 </p>
                 <p className="font-serif text-[15px] lg:text-[16px] leading-relaxed text-ink/90 text-justify mb-6">
                   The system brings Availability, Performance, and Quality metrics into a single interface, allowing plant managers and executives to monitor CNC machines, VMC units, and forging presses instead of relying on disconnected spreadsheets and delayed reporting.
                 </p>
                 <p className="font-serif text-[15px] lg:text-[16px] leading-relaxed text-ink/90 text-justify mb-8">
                   The application combines an interactive 3D factory floor with live manufacturing data, Firebase Firestore, Google Authentication, and role-based access for floor managers and executive viewers.
                 </p>

                 <div className="mt-auto border-t border-border pt-4">
                   <span className="font-mono text-[8px] tracking-[0.3em] text-muted uppercase block mb-2">TECH STACK</span>
                   <span className="font-mono text-[10px] tracking-[0.1em] text-ink uppercase leading-relaxed">
                     Next.js · React · React Three Fiber · Firebase Firestore · Google Auth · TypeScript
                   </span>
                 </div>
               </div>
               
               {/* Technical Visual */}
               <div className="lg:col-span-7 h-[300px] md:h-[400px] border border-ink bg-black/[0.01] overflow-hidden group-hover:bg-black/[0.03] transition-colors duration-500 relative">
                 <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
                 <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />
                 <OeeSvg />
               </div>
             </div>
          </div>

          {/* 02 & 03: CELLMONITORAI & BTC DECODER (Secondary Spread) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 border-b border-ink/30 pb-16">
            
            {/* 02 CELLMONITORAI */}
            <div className="group flex flex-col h-full border-b lg:border-b-0 border-ink/30 pb-12 lg:pb-0 lg:border-r lg:border-ink/20 lg:pr-16">
              <div className="font-mono text-[9px] tracking-[0.3em] text-ink uppercase mb-2">02 — INDUSTRIAL AI · COMPUTER VISION</div>
              <h3 className="font-serif text-3xl md:text-4xl text-ink uppercase tracking-tight leading-none mb-6 group-hover:italic transition-all duration-300">
                CellMonitorAI
              </h3>
              
              <div className="h-[250px] border border-ink bg-black/[0.01] mb-8 overflow-hidden group-hover:bg-black/[0.03] transition-colors duration-500 relative">
                <CellMonitorSvg />
              </div>

              <div className="flex-1">
                <p className="font-serif text-[15px] leading-relaxed text-ink/90 text-justify mb-4">
                  A computer-vision monitoring system built during my time at Ramco Steels to analyze activity inside manufacturing cells. CellMonitorAI uses YOLOv8 for person detection and ByteTrack for tracking operators as they move through defined manufacturing zones.
                </p>
                <p className="font-serif text-[15px] leading-relaxed text-ink/90 text-justify mb-6">
                  It analyzes operator interaction with CNC machines and distinguishes activities such as machine interaction, quality inspection, movement, and idle time. A Streamlit dashboard provides live analytics from either uploaded video or a webcam stream, while a zone-setup tool allows manufacturing areas to be defined directly on video.
                </p>
              </div>

              <div className="mt-auto border-t border-border pt-4 flex flex-col gap-4">
                <div>
                  <span className="font-mono text-[8px] tracking-[0.3em] text-muted uppercase block mb-2">TECH STACK</span>
                  <span className="font-mono text-[9px] tracking-[0.1em] text-ink uppercase">Python · YOLOv8 · ByteTrack · OpenCV · Streamlit</span>
                </div>
                <a href="https://github.com/imfarhan0105-bits/CellMonitorAI" target="_blank" rel="noopener noreferrer" className="font-mono text-[9px] tracking-[0.2em] text-ink font-bold hover:text-accent w-max">GITHUB →</a>
              </div>
            </div>

            {/* 03 BITCOIN DECODER */}
            <div className="group flex flex-col h-full">
              <div className="font-mono text-[9px] tracking-[0.3em] text-ink uppercase mb-2">03 — BITCOIN · PROTOCOL ENGINEERING · FULL-STACK</div>
              <h3 className="font-serif text-3xl md:text-4xl text-ink uppercase tracking-tight leading-none mb-6 group-hover:italic transition-all duration-300">
                Bitcoin Transactions Decoder
              </h3>
              
              <div className="h-[250px] border border-ink bg-black/[0.01] mb-8 overflow-hidden group-hover:bg-black/[0.03] transition-colors duration-500 relative">
                <BtcDecoderSvg />
              </div>

              <div className="flex-1">
                <p className="font-serif text-[15px] leading-relaxed text-ink/90 text-justify mb-4">
                  A full-stack Bitcoin transaction decoder built to understand what actually happens beneath the surface of a Bitcoin transaction. Users provide raw transaction hex and the system parses the underlying serialized structure into readable transaction data, including the version, inputs, outputs, scripts, witness information, and transaction ID.
                </p>
                <p className="font-serif text-[15px] leading-relaxed text-ink/90 text-justify mb-6">
                  The core parser was implemented from scratch rather than relying on an external Bitcoin library. The backend exposes a FastAPI decoding endpoint while a React/TypeScript frontend turns the parsed protocol data into an interactive interface.
                </p>
              </div>

              <div className="mt-auto border-t border-border pt-4 flex flex-col gap-4">
                <div>
                  <span className="font-mono text-[8px] tracking-[0.3em] text-muted uppercase block mb-2">TECH STACK</span>
                  <span className="font-mono text-[9px] tracking-[0.1em] text-ink uppercase">Python · FastAPI · React · TypeScript · Vite · Tailwind · Framer Motion</span>
                </div>
                <a href="https://github.com/imfarhan0105-bits/BTC-Transactions-Decoder" target="_blank" rel="noopener noreferrer" className="font-mono text-[9px] tracking-[0.2em] text-ink font-bold hover:text-accent w-max">GITHUB →</a>
              </div>
            </div>

          </div>

          {/* 04 & 05: 5S PORTAL & BITS CLOWDER (Tertiary Compact Spread) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 pb-8">
            
            {/* 04 5S PORTAL */}
            <div className="group flex flex-col border border-ink/20 p-6 md:p-8 hover:bg-black/[0.01] transition-colors duration-500 relative">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-ink" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-ink" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />
              
              <div className="font-mono text-[8px] tracking-[0.3em] text-ink uppercase mb-2">04 — INDUSTRIAL SOFTWARE · ENTERPRISE WEB</div>
              <h3 className="font-serif text-2xl md:text-3xl text-ink uppercase tracking-tight leading-none mb-6 group-hover:italic transition-all duration-300">
                5S Portal / Ramco Shine
              </h3>
              
              <div className="h-[200px] border border-border bg-paper mb-6 overflow-hidden">
                <FiveSSvg />
              </div>

              <p className="font-serif text-[14px] leading-relaxed text-ink/90 text-justify mb-6 flex-1">
                A web application developed during an internship at Ramco Steels to communicate and track the company's 5S implementation journey across factories. The portal brings together the major components of the workplace 5S program: its core message, leadership and zone structures, monthly audit tracking, and improvement and recognition stories. It also includes Firebase-powered authentication and a structured multi-page application for navigating the different operational areas.
              </p>

              <div className="border-t border-border pt-4 flex flex-col gap-3 mt-auto">
                <span className="font-mono text-[8px] tracking-[0.1em] text-ink uppercase">React · Vite · React Router · Firebase · Lucide</span>
                <div className="flex flex-wrap gap-4 mt-2">
                  <a href="https://github.com/imfarhan0105-bits/ramco-shine" target="_blank" rel="noopener noreferrer" className="font-mono text-[8px] tracking-[0.2em] text-ink font-bold hover:text-accent">GITHUB →</a>
                  <a href="https://ramco-shine.vercel.app/" target="_blank" rel="noopener noreferrer" className="font-mono text-[8px] tracking-[0.2em] text-ink font-bold hover:text-accent">LIVE DEMO →</a>
                </div>
              </div>
            </div>

            {/* 05 BITS CLOWDER */}
            <div className="group flex flex-col border border-ink/20 p-6 md:p-8 hover:bg-black/[0.01] transition-colors duration-500 relative">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-ink" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-ink" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />
              
              <div className="font-mono text-[8px] tracking-[0.3em] text-ink uppercase mb-2">05 — AI · FULL-STACK · CAMPUS SYSTEMS</div>
              <h3 className="font-serif text-2xl md:text-3xl text-ink uppercase tracking-tight leading-none mb-6 group-hover:italic transition-all duration-300">
                BITS Clowder
              </h3>
              
              <div className="h-[200px] border border-border bg-paper mb-6 overflow-hidden">
                <ClowderSvg />
              </div>

              <p className="font-serif text-[14px] leading-relaxed text-ink/90 text-justify mb-6 flex-1">
                A campus-focused AI chatbot designed around the everyday information needs of BITS students. BITS Clowder combines a Python backend, web frontend, and locally served Phi-3 model through Ollama to create a conversational interface for campus queries. The project uses four campus cats as its conversational hosts, giving the system a deliberately playful personality while keeping the underlying architecture focused on practical campus information retrieval and interaction.
              </p>

              <div className="border-t border-border pt-4 flex flex-col gap-3 mt-auto">
                <span className="font-mono text-[8px] tracking-[0.1em] text-ink uppercase">Python · FastAPI / Uvicorn · Ollama · Phi-3 · JavaScript</span>
                <div className="flex flex-wrap gap-4 mt-2">
                  <a href="https://github.com/imfarhan0105-bits/BITS-Clowder" target="_blank" rel="noopener noreferrer" className="font-mono text-[8px] tracking-[0.2em] text-ink font-bold hover:text-accent">GITHUB →</a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
