"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function ProductJournalPage() {
  return (
    <main className="min-h-screen bg-paper text-ink pb-20 flex flex-col">
      {/* Top Masthead Rules */}
      <div className="w-full h-[4px] bg-ink" />
      <header className="border-b border-ink bg-paper">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-ink hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>FRONT PAGE</span>
          </Link>

          <Link
            href="/"
            className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-ink uppercase"
          >
            THE PRODUCT JOURNAL
          </Link>

          <Link
            href="/blogs"
            className="font-mono text-[9px] font-bold tracking-[0.22em] uppercase text-ink border border-ink px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors"
          >
            BLOGS →
          </Link>
        </div>
      </header>
      <div className="w-full h-[2px] bg-ink mb-8 md:mb-12" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full flex-1 flex flex-col">
        {/* Issue Metadata Strip */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-3 border-y border-ink mb-12 font-mono text-[9px] uppercase tracking-[0.25em] text-ink gap-2">
          <div className="flex items-center gap-4">
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">FOLIO II</span>
            <span>PRODUCT THINKING, TEARDOWNS &amp; BUILD LOGS</span>
          </div>
          <div className="text-accent font-bold">STATUS: IN PRESS</div>
        </div>

        {/* Centerpiece Editorial Notice + WORK IN PROGRESS Stamp */}
        <div className="flex-1 flex flex-col items-center justify-center py-10 md:py-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-10 inline-block border-[3px] border-accent p-1.5 select-none"
          >
            <div className="border border-accent px-6 py-3 sm:px-10 sm:py-4">
              <span className="font-mono text-xl sm:text-3xl md:text-4xl font-bold tracking-[0.28em] text-accent uppercase block">
                WORK IN PROGRESS
              </span>
            </div>
          </motion.div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-tighter leading-[0.95] text-ink uppercase mb-5 max-w-3xl">
            The Product Journal
          </h1>

          <p className="font-serif italic text-lg sm:text-xl text-ink/80 max-w-xl mb-10 leading-relaxed">
            Product teardowns, system architecture notes, and build logs are currently being compiled at the editorial desk.
          </p>

          <Link
            href="/"
            className="group relative inline-flex items-center justify-center px-8 py-4 border border-ink text-ink overflow-hidden transition-colors hover:text-paper"
          >
            <span className="absolute inset-0 bg-ink translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            <span className="relative z-10 font-mono text-[10px] font-bold tracking-[0.25em] uppercase flex items-center gap-3">
              <span>RETURN TO FRONT PAGE</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}
