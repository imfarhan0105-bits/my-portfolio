import { Navbar } from "@/components/layout/Navbar";
import { ReadingProgress } from "@/components/layout/ReadingProgress";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Placeholder } from "@/components/sections/Placeholder";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { OpenSource } from "@/components/sections/OpenSource";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { FloatingPenButton } from "@/components/ui/FloatingPenButton";
import { FloatingJournalButton } from "@/components/ui/FloatingJournalButton";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col pb-12">
      <Navbar />
      <ReadingProgress />
      
      <Hero />
      
      <About />
      
      <Experience />
      
      <Projects />
      
      <OpenSource />
      
      <Achievements />
      
      <Contact />
      
      <FloatingJournalButton />
      <FloatingPenButton />

      <footer className="py-8 border-t-[4px] border-ink bg-paper">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between">
          <span className="font-serif text-lg font-bold text-ink uppercase tracking-tighter mb-4 md:mb-0">
            PORTFOLIO
          </span>
          <span className="font-mono text-[9px] text-ink tracking-[0.2em] uppercase font-bold">
            &copy; {new Date().getFullYear()} MOHD FARHAN AKHTAR. ALL RIGHTS RESERVED.
          </span>
        </div>
      </footer>
    </main>
  );
}
