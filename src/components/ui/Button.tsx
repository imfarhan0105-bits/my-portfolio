"use client";

import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-ink text-paper hover:bg-ink/90 border border-ink",
    secondary: "bg-paper text-ink hover:bg-black/5 border border-ink",
    outline: "bg-transparent border border-border text-ink hover:border-ink hover:bg-black/5",
    ghost: "bg-transparent text-muted hover:text-ink hover:bg-black/5",
  };

  const sizes = {
    sm: "px-3 py-1 text-[10px] font-mono tracking-widest",
    md: "px-6 py-2 text-xs font-mono tracking-widest",
    lg: "px-8 py-3 text-sm font-mono tracking-widest",
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ y: 1 }}
      className={cn(
        "inline-flex items-center justify-center transition-colors uppercase",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
