interface PlaceholderProps {
  id: string;
  title: string;
  number: string;
}

export function Placeholder({ id, title, number }: PlaceholderProps) {
  return (
    <section id={id} className="py-16 border-b border-border relative bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-ink pb-2 mb-6">
          <h2 className="font-serif text-3xl md:text-4xl text-ink uppercase tracking-tight leading-none mb-2 md:mb-0">
            {title}
          </h2>
          <span className="font-mono text-[9px] tracking-[0.2em] text-muted uppercase">
            SECTION {number}
          </span>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          <div className="min-h-[150px] border border-border bg-black/[0.02] flex items-center justify-center p-6">
             <div className="font-serif text-lg text-ink/60 text-center italic max-w-md">
               Editorial content pending. This section will feature detailed investigations into {title.toLowerCase()}...
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
