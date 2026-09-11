import { cn } from "@/lib/utils";

interface MicroLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function MicroLabel({ children, className, ...props }: MicroLabelProps) {
  return (
    <span
      className={cn(
        "font-mono text-[10px] tracking-widest uppercase text-muted border border-border px-2 py-0.5 bg-black/[0.02]",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
