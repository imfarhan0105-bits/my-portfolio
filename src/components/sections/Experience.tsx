"use client";

import { motion } from "framer-motion";
import React from "react";


const experiences = [
  {
    id: "01",
    role: "Open Source Developer",
    organization: "GirlScript Summer of Code",
    dates: "May 2026 – Aug 2026",
    type: "Part-time",
    location: "Remote",
    description: "Contributed to open-source projects, working on issues, code changes, and improvements.\n\nCollaborated with the open-source community via GitHub for development, code reviews, issue tracking, and version control.",
    skills: "Open-Source Development and GitHub",
    credential: "GSSoC 2026 - Contributor"
  },
  {
    id: "02",
    role: "Senior Associate",
    organization: "Center for Entrepreneurial Leadership (CEL), BITS Goa",
    dates: "Aug 2025 – Aug 2026",
    type: "Full-time",
    location: "Goa, India · On-site",
    description: "Promoted to Senior Associate, taking greater ownership of CEL's events, including managing Coalescence across marketing, design, logistics, and operations.",
    skills: "Marketing Strategy and Event Management"
  },
  {
    id: "03",
    role: "Data Science / Software Engineer Intern",
    organization: "Ramco Steels Pvt. Ltd.",
    dates: "May 2026 – Jul 2026",
    type: "Internship",
    location: "Faridabad, Haryana, India · On-site",
    description: "Worked on data analysis, web-based industrial applications, and AI-driven solutions as part of a summer internship at Ramco Steels.",
    skills: "Software Development · Python"
  },
  {
    id: "04",
    role: "Sales and Growth Intern",
    organization: "ZeroShift",
    dates: "Oct 2025 – Dec 2025",
    type: "Internship",
    location: "Remote",
    description: "Worked with the ZeroShift team to support the development of AI-driven tools and digital products for growing brands. Contributed to projects focused on automation and product development, helping build efficient workflows and scalable web/mobile solutions.",
    skills: "Data Analysis and Marketing Strategy"
  },
  {
    id: "05",
    role: "Founder",
    organization: "Stealth Startup",
    dates: "May 2025 – Nov 2025",
    type: "Full-time",
    location: "Goa, India · On-site",
    description: "Founded the venture as part of the NVC (New Venture Creation) course at BITS Pilani, exploring a non-invasive X-ray and IR-based inspection system to detect visibly defective e-commerce products before delivery and reduce avoidable returns.\n\nConducted field research across multiple warehouses in Goa and interviewed 20+ industry professionals across Goa and India, ultimately identifying the solution's high implementation cost and technical complexity as key feasibility constraints.",
    skills: "Start-up Leadership"
  },
  {
    id: "06",
    role: "Crew Member",
    organization: "Center for Entrepreneurial Leadership (CEL), BITS Goa",
    dates: "Aug 2024 – Aug 2025",
    type: "Full-time",
    location: "On-site",
    description: "Contributed to the planning and execution of Coalescence, BITS Goa's startup fest, across marketing, design, logistics, and on-ground operations."
  },
  {
    id: "07",
    role: "Crew Member",
    organization: "Department of Journalism and Media Affairs, BITS Goa",
    dates: "Aug 2024 – Aug 2025",
    type: "Full-time",
    location: "On-site",
    description: "Covered campus events, fests, and student initiatives, identifying and developing stories for college media.\n\nContributed to event coverage, content creation, and visual design, including posters and promotional material."
  }
];

const credentials = [
  {
    id: "C-01",
    name: "GCI World April 2026 — Data Science",
    issuer: "Matsuo-lab at U-Tokyo",
    date: "Aug 2026",
    description: "Successfully completed GCI World April 2026, a course covering the fundamental theories and implementations of Data Science, organized by the Matsuo Laboratory.",
    skills: "Data Science and Data Analysis"
  },
  {
    id: "C-02",
    name: "Inclusive Open Source Community Orientation LFC102",
    issuer: "The Linux Foundation",
    date: "Aug 2026",
    credentialId: "LF-piu4or42b4",
    description: "Completed the Linux Foundation's Inclusive Open Source Community Orientation (LFC102), covering principles and practices for participating effectively in open-source.",
    skills: "Open-Source Development"
  }
];

export function Experience() {
  return (
    <section id="work" className="py-20 md:py-32 border-t border-border relative bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink pb-2 mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[4rem] text-ink uppercase tracking-tighter leading-none mb-2 md:mb-0">
            The Working Record
          </h2>
          <span className="font-mono text-[9px] tracking-[0.2em] text-ink font-bold uppercase">
            SECTION 03
          </span>
        </div>

        {/* The Continuous Editorial Ledger */}
        <div className="mb-24">
          
          {/* 
            Desktop Layout: CSS Grid
            col 1: Connector Track (30px)
            col 2: Left Index (approx 30%)
            col 3: Right Content (approx 70%)
          */}
          <div className="hidden md:grid grid-cols-[40px_minmax(250px,32%)_1fr] gap-x-8 gap-y-16">
            
            {/* The CEL Connector Line (Spans rows 2 to 6) */}
            <div className="col-start-1 flex justify-center py-4 relative" style={{ gridRowStart: 2, gridRowEnd: 7 }}>
              <div className="w-px h-[calc(100%-80px)] mt-[40px] bg-ink/30 relative">
                {/* Connector Nodes */}
                <div className="absolute top-0 -left-[3px] w-[7px] h-[7px] bg-ink rounded-full" />
                <div className="absolute bottom-0 -left-[3px] w-[7px] h-[7px] bg-ink rounded-full" />
                
                {/* Annotation */}
                <div className="absolute top-1/2 -left-4 -translate-y-1/2 -translate-x-full -rotate-90 font-mono text-[8px] tracking-[0.3em] uppercase text-muted whitespace-nowrap">
                  CEL PROGRESSION
                </div>
              </div>
            </div>

            {/* Experience Entries */}
            {experiences.map((exp, index) => (
              <React.Fragment key={exp.id}>
                
                {/* Left Side: Metadata Index */}
                <div 
                  className="col-start-2 flex flex-col group border-t border-border pt-4 mt-2" 
                  style={{ gridRowStart: index + 1 }}
                >
                  <span className="font-mono text-[12px] font-bold tracking-widest text-ink mb-4">
                    {exp.id}
                  </span>
                  <h3 className="font-serif text-2xl lg:text-3xl text-ink uppercase tracking-tight leading-tight mb-3 transition-colors duration-300 group-hover:text-accent">
                    {exp.role}
                  </h3>
                  <h4 className="font-sans font-bold text-[10px] lg:text-[11px] tracking-[0.15em] text-ink uppercase mb-6 pr-4">
                    {exp.organization}
                  </h4>
                  
                  <div className="mt-auto">
                    <div className="font-mono text-[9px] tracking-[0.2em] text-ink/80 uppercase mb-2">
                      {exp.dates}
                    </div>
                    <div className="font-mono text-[8px] tracking-[0.15em] text-muted uppercase">
                      {exp.type} {exp.location ? `· ${exp.location}` : ''}
                    </div>
                  </div>
                </div>

                {/* Right Side: Article Content */}
                <div 
                  className="col-start-3 flex flex-col group border-t border-border pt-4 mt-2" 
                  style={{ gridRowStart: index + 1 }}
                >
                  <div className="flex-1">
                    {exp.description.split('\n\n').map((paragraph, i) => (
                      <p key={i} className="font-serif text-[15px] lg:text-[16px] leading-relaxed text-ink/90 text-justify mb-5 transition-opacity duration-300 group-hover:text-ink">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  
                  <div className="mt-auto flex flex-col gap-2 border-t border-border/50 pt-4 pb-2">
                    {exp.skills && (
                      <div className="font-mono text-[8px] tracking-[0.2em] text-ink uppercase">
                        <span className="opacity-50 mr-2">APPLIED:</span> {exp.skills}
                      </div>
                    )}
                    {exp.credential && (
                      <div className="font-mono text-[8px] tracking-[0.2em] text-ink uppercase">
                        <span className="opacity-50 mr-2">CREDENTIAL:</span> {exp.credential}
                      </div>
                    )}
                  </div>
                </div>

              </React.Fragment>
            ))}
          </div>

          {/* 
            Mobile Layout: Stacked Naturally
            No accordions, everything visible.
          */}
          <div className="flex flex-col gap-16 md:hidden">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="flex flex-col relative border-t border-border pt-6">
                
                {/* Mobile CEL Connector Line (only for 02 to 06 progression context if needed, but simple stack is preferred) */}
                {exp.id === "02" && (
                  <div className="absolute top-[80px] -left-2 bottom-[-100%] w-px bg-ink/20 hidden" />
                )}

                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-mono text-[12px] font-bold tracking-widest text-ink">
                    {exp.id}
                  </span>
                  <div className="font-mono text-[9px] tracking-[0.2em] text-ink/80 uppercase">
                    {exp.dates}
                  </div>
                </div>
                
                <h3 className="font-serif text-2xl text-ink uppercase tracking-tight leading-tight mb-2">
                  {exp.role}
                </h3>
                <h4 className="font-sans font-bold text-[10px] tracking-[0.15em] text-ink uppercase mb-6">
                  {exp.organization}
                </h4>
                
                <div className="flex-1 mb-6">
                  {exp.description.split('\n\n').map((paragraph, i) => (
                    <p key={i} className="font-serif text-[15px] leading-relaxed text-ink/90 text-justify mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
                
                <div className="flex flex-col gap-2 font-mono text-[8px] tracking-[0.2em] text-muted uppercase">
                  <div>{exp.type} {exp.location ? `· ${exp.location}` : ''}</div>
                  {exp.skills && <div>APPLIED: {exp.skills}</div>}
                  {exp.credential && <div>CREDENTIAL: {exp.credential}</div>}
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Credentials Section */}
        <div className="flex flex-col border-t-4 border-ink pt-16">
          <div className="font-mono text-[10px] tracking-[0.3em] text-ink uppercase mb-12 border-b border-ink pb-2 inline-flex items-center gap-4">
            <span className="bg-ink text-paper px-2 py-1 font-bold">CREDENTIALS</span>
            <span className="text-muted tracking-widest">LICENSES & CERTIFICATIONS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {credentials.map((cert) => (
              <div key={cert.id} className="relative group border border-border bg-black/[0.01] p-6 md:p-8 hover:bg-black/[0.03] transition-colors duration-500">
                
                {/* Archival styling elements */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-ink" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-ink" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />
                
                <div className="flex justify-between items-start mb-4">
                  <div className="font-mono text-[9px] tracking-[0.2em] text-muted uppercase">
                    ISSUED {cert.date}
                  </div>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl text-ink leading-tight mb-2 pr-4 group-hover:italic transition-all duration-300">
                  {cert.name}
                </h3>
                
                <h4 className="font-sans font-bold text-[10px] tracking-[0.15em] text-ink uppercase mb-6 pb-4 border-b border-border inline-block">
                  {cert.issuer}
                </h4>

                <p className="font-serif text-[14px] leading-relaxed text-ink/80 text-justify mb-6">
                  {cert.description}
                </p>

                <div className="flex flex-col gap-2 font-mono text-[8px] tracking-[0.2em] text-ink uppercase border-t border-border pt-4">
                  {cert.credentialId && (
                    <div className="flex justify-between">
                      <span className="opacity-50">CREDENTIAL ID</span>
                      <span>{cert.credentialId}</span>
                    </div>
                  )}
                  {cert.skills && (
                    <div className="flex justify-between">
                      <span className="opacity-50">VERIFIED SKILLS</span>
                      <span className="text-right ml-4">{cert.skills}</span>
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
