"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { blogPosts, blogSections, type BlogSection } from "@/lib/blogs";
import { socialLinks } from "@/lib/data";

const filterOptions: Array<"ALL" | BlogSection> = ["ALL", "BITCOIN", "MONEY", "MARGINALIA"];

export default function BlogsPage() {
  const [activeFilter, setActiveFilter] = useState<"ALL" | BlogSection>("ALL");

  const visibleSections =
    activeFilter === "ALL"
      ? blogSections
      : blogSections.filter((section) => section.id === activeFilter);

  const visibleCount =
    activeFilter === "ALL"
      ? blogPosts.length
      : blogPosts.filter((post) => post.section === activeFilter).length;

  return (
    <main className="min-h-screen bg-paper text-ink pb-20">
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
            className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-ink uppercase"
          >
            DISPATCHES
          </Link>

          <a
            href={socialLinks.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[9px] font-bold tracking-[0.22em] uppercase text-ink border border-ink px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors"
          >
            <span>MEDIUM</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </header>
      <div className="w-full h-[2px] bg-ink mb-8 md:mb-12" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Issue Metadata Strip */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-3 border-y border-ink mb-10 font-mono text-[9px] uppercase tracking-[0.25em] text-ink gap-2">
          <div className="flex items-center gap-4">
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">SUPPLEMENT</span>
            <span>MOHD FARHAN AKHTAR — MEDIUM ARCHIVE</span>
          </div>
          <div className="text-muted font-bold">
            {visibleCount} {visibleCount === 1 ? "ESSAY" : "ESSAYS"} INDEXED
          </div>
        </div>

        {/* Masthead Title */}
        <div className="mb-10">
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl tracking-tighter leading-[0.9] text-ink uppercase mb-4">
            The Editorial Ledger
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-ink/80 max-w-2xl">
            Essays, technical dispatches, and personal writings—published on Medium.
          </p>
        </div>

        {/* Column Filter Strip */}
        <div className="flex flex-wrap items-center gap-2 border-y border-border py-4 mb-14">
          <span className="font-mono text-[9px] tracking-[0.25em] text-muted uppercase mr-3">
            COLUMNS:
          </span>
          {filterOptions.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                onClick={() => setActiveFilter(option)}
                className={`font-mono text-[9px] font-bold tracking-[0.22em] uppercase px-3 py-1.5 border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-ink text-paper border-ink"
                    : "bg-transparent text-ink border-border hover:border-ink"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Editorial Sections */}
        <div className="space-y-16">
          {visibleSections.map((section) => {
            const sectionPosts = blogPosts.filter((p) => p.section === section.id);
            const majorPost = sectionPosts.find((p) => p.isMajor);
            const regularPosts = sectionPosts.filter((p) => !p.isMajor);

            return (
              <section key={section.id} className="border-t-[3px] border-ink pt-6">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-ink pb-4 mb-8 gap-3">
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.25em] text-accent font-bold uppercase block mb-2">
                      {section.edition}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink uppercase leading-none">
                      {section.label}
                    </h2>
                  </div>
                  <p className="font-serif italic text-base text-muted max-w-md">
                    {section.description}
                  </p>
                </div>

                {/* Major Feature Card (e.g., "The Bitcoin") */}
                {majorPost && (
                  <motion.a
                    href={majorPost.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="group block border border-ink bg-paper p-6 sm:p-8 mb-8 hover:bg-black/[0.02] transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3 font-mono text-[9px] tracking-[0.25em] uppercase">
                        <span className="bg-accent text-paper px-2.5 py-1 font-bold">
                          {majorPost.tag ?? "MAJOR"}
                        </span>
                        <span className="text-ink font-bold">{majorPost.issueNumber}</span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-bold tracking-[0.22em] uppercase text-ink group-hover:text-accent transition-colors">
                        <span>READ ON MEDIUM</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <h3 className="font-serif text-4xl sm:text-5xl tracking-tight leading-[1.02] text-ink group-hover:text-accent transition-colors mb-3">
                      {majorPost.title}
                    </h3>

                    <div className="h-[1px] w-full bg-border my-4" />

                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted">
                      PRIMARY DISPATCH · MEDIUM.COM/@IMFARHAN0105
                    </p>
                  </motion.a>
                )}

                {/* Regular Column Grid */}
                {regularPosts.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-x-8 gap-y-8 ${
                      regularPosts.length === 1
                        ? "md:grid-cols-1 max-w-2xl"
                        : regularPosts.length === 2
                        ? "md:grid-cols-2"
                        : "md:grid-cols-3"
                    }`}
                  >
                    {regularPosts.map((post, idx) => (
                      <motion.a
                        key={post.id}
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.06 }}
                        className="group flex flex-col justify-between border-t border-ink pt-5 pb-4 hover:border-accent transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.22em] uppercase mb-3">
                            <span className="font-bold text-ink">{post.issueNumber}</span>
                            <span className="text-accent font-bold">
                              {post.tag ?? post.section}
                            </span>
                          </div>

                          <h3 className="font-serif text-2xl tracking-tight leading-[1.15] text-ink group-hover:text-accent transition-colors mb-6">
                            {post.title}
                          </h3>
                        </div>

                        <div className="flex items-center justify-between border-t border-border pt-3 font-mono text-[9px] tracking-[0.2em] uppercase">
                          <span className="text-muted">MEDIUM ESSAY</span>
                          <span className="inline-flex items-center gap-1 font-bold text-ink group-hover:text-accent transition-colors">
                            <span>READ</span>
                            <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
