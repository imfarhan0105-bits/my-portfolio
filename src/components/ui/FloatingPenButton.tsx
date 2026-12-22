"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export function FloatingPenButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.6, ease: "easeOut" }}
      className="fixed bottom-12 right-4 sm:bottom-14 sm:right-8 z-40"
    >
      <Link
        href="/blogs"
        aria-label="Open Blogs & Editorial Dispatches"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative flex flex-col items-end focus:outline-none"
      >
        {/* Fountain Pen Silhouette */}
        <motion.div
          animate={{
            y: hovered ? -4 : 0,
            rotate: hovered ? -4 : 0,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="relative drop-shadow-[0_6px_14px_rgba(24,24,23,0.16)]"
        >
          <svg
            width="116"
            height="104"
            viewBox="0 0 116 104"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible"
          >
            {/* Paper halo backing so the pen reads cleanly over rules & text */}
            <g
              transform="rotate(-40 58 52)"
              stroke="#F6F5F0"
              strokeWidth="6"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path d="M12 52 L28 45 L34 45 L34 59 L28 59 Z" fill="#F6F5F0" />
              <rect x="34" y="44" width="10" height="16" rx="1" fill="#F6F5F0" />
              <path d="M44 43 L96 44.5 C101 44.7 104 47.5 104 52 C104 56.5 101 59.3 96 59.5 L44 61 Z" fill="#F6F5F0" />
              <path d="M62 42 L94 42 L94 44.5" fill="none" />
            </g>

            {/* Actual Fountain Pen */}
            <g transform="rotate(-40 58 52)">
              {/* Nib */}
              <path
                d="M11 52 L27 45.2 L33.5 45.2 L33.5 58.8 L27 58.8 Z"
                fill="#F6F5F0"
                stroke="#181817"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Nib shoulders engraving */}
              <path
                d="M27 45.2 L24.5 49 M27 58.8 L24.5 55"
                stroke="#181817"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
              {/* Nib slit */}
              <line
                x1="11.5"
                y1="52"
                x2="23.5"
                y2="52"
                stroke="#181817"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              {/* Breather hole */}
              <circle
                cx="24.5"
                cy="52"
                r="1.7"
                fill={hovered ? "#B03A2E" : "#181817"}
                className="transition-colors duration-300"
              />
              {/* Wet ink nib tip */}
              <circle
                cx="11.2"
                cy="52"
                r={hovered ? "2.1" : "1.2"}
                fill="#B03A2E"
                className="transition-all duration-300"
              />

              {/* Grip Collar / Section */}
              <rect
                x="33.5"
                y="44"
                width="9.5"
                height="16"
                fill="#181817"
                stroke="#181817"
                strokeWidth="1.5"
              />
              {/* Editorial crimson collar ring */}
              <rect x="40.5" y="43.5" width="2.5" height="17" fill="#B03A2E" />

              {/* Main Faceted Barrel */}
              <path
                d="M43 43 L96 44.5 C101 44.7 104 47.5 104 52 C104 56.5 101 59.3 96 59.5 L43 61 Z"
                fill="#181817"
                stroke="#181817"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Tactile paper-toned ink window / editorial highlight */}
              <rect
                x="49"
                y="46.2"
                width="36"
                height="3.2"
                rx="0.5"
                fill="#F6F5F0"
                fillOpacity="0.9"
              />
              {/* Micro-rule inside barrel */}
              <line
                x1="49"
                y1="54.5"
                x2="90"
                y2="54.5"
                stroke="#F6F5F0"
                strokeWidth="0.8"
                strokeOpacity="0.35"
              />

              {/* Finial cap band */}
              <line
                x1="93"
                y1="44.4"
                x2="93"
                y2="59.6"
                stroke="#F6F5F0"
                strokeWidth="1.2"
                strokeOpacity="0.8"
              />

              {/* Pocket Clip */}
              <path
                d="M95 44.5 L95 40.8 L63 40.8 C60.5 40.8 59.5 42 59.5 43"
                stroke="#181817"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="60" cy="41.4" r="1.3" fill="#B03A2E" />
            </g>

            {/* Drawn ink stroke under nib tip */}
            <motion.path
              d="M 10 86 Q 28 84, 52 86"
              stroke="#B03A2E"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0.25, opacity: 0.6 }}
              animate={{
                pathLength: hovered ? 1 : 0.28,
                opacity: hovered ? 1 : 0.65,
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </svg>
        </motion.div>

        {/* Crisp Editorial Stamp Label */}
        <div className="-mt-2 mr-1 flex items-center gap-1.5 bg-paper border border-ink px-2.5 py-1 shadow-[2px_2px_0px_#181817] group-hover:bg-ink group-hover:text-paper transition-colors duration-200">
          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
          <span className="font-mono text-[9px] font-bold tracking-[0.22em] uppercase">
            BLOGS
          </span>
          <span className="font-mono text-[10px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
