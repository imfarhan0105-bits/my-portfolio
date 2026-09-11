import { personalData } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="py-24 border-t border-border relative bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Contact Block */}
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
          
          <div className="font-mono text-[10px] tracking-[0.3em] text-ink font-bold uppercase mb-6 flex items-center justify-center gap-4 border-b-2 border-ink pb-2 inline-flex px-4">
            <span>THE EDITORIAL DESK</span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[4rem] tracking-tighter text-ink leading-none mb-6">
            Correspondence
          </h2>
          
          <p className="font-serif italic text-xl md:text-2xl text-ink/80 mb-12 max-w-lg">
            Whether for technical inquiries, collaborative research, or engineering roles, the desk is always open.
          </p>

          <a 
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalData.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center px-8 py-4 border border-ink text-ink overflow-hidden transition-colors hover:text-paper"
          >
            <span className="absolute inset-0 bg-ink translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></span>
            <span className="relative z-10 font-mono text-[11px] font-bold tracking-[0.25em] uppercase flex items-center gap-3">
              WRITE TO FARHAN
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </span>
          </a>

        </div>
        
      </div>
    </section>
  );
}
