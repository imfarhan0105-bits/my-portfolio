"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export function FloatingJournalButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.0, duration: 0.6, ease: "easeOut" }}
      className="fixed bottom-[184px] right-4 sm:bottom-[196px] sm:right-8 z-40"
    >
      <Link
        href="/product-journal"
        aria-label="Open The Product Journal"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative flex flex-col items-end focus:outline-none"
      >
        {/* Bound Field Journal Silhouette */}
        <motion.div
          animate={{
            y: hovered ? -4 : 0,
            rotate: hovered ? 2 : 0,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="relative drop-shadow-[0_6px_14px_rgba(24,24,23,0.16)]"
        >
          <svg
            width="86"
            height="92"
            viewBox="0 0 86 92"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible"
          >
            {/* Paper halo backing so the journal reads cleanly over rules & text */}
            <g
              transform="rotate(-8 43 46)"
              stroke="#F6F5F0"
              strokeWidth="6"
              strokeLinejoin="round"
            >
              <rect x="16" y="10" width="54" height="68" rx="2" fill="#F6F5F0" />
              <path d="M52 78 L52 87 L56 84 L60 87 L60 78 Z" fill="#F6F5F0" />
            </g>

            {/* Actual Editorial Product Journal */}
            <g transform="rotate(-8 43 46)">
              {/* Page edges (bottom & right thickness) */}
              <path
                d="M19 76 L69 76 L69 13"
                stroke="#181817"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <rect
                x="18"
                y="12"
                width="51"
                height="64"
                rx="1.5"
                fill="#F6F5F0"
                stroke="#181817"
                strokeWidth="1.2"
              />

              {/* Front Cover */}
              <rect
                x="15"
                y="9"
                width="51"
                height="65"
                rx="1.5"
                fill="#181817"
                stroke="#181817"
                strokeWidth="1.6"
              />

              {/* Stitched Spine Binding */}
              <rect
                x="15"
                y="9"
                width="8"
                height="65"
                fill="#181817"
                stroke="#F6F5F0"
                strokeOpacity="0.25"
                strokeWidth="0.8"
              />
              <line x1="23" y1="9" x2="23" y2="74" stroke="#F6F5F0" strokeOpacity="0.45" strokeWidth="1" />

              {/* Cover Editorial Label Plate */}
              <rect
                x="28"
                y="20"
                width="31"
                height="20"
                fill="#F6F5F0"
              />
              <line x1="31" y1="26" x2="56" y2="26" stroke="#181817" strokeWidth="1.5" />
              <line x1="31" y1="30.5" x2="51" y2="30.5" stroke="#181817" strokeWidth="1" strokeOpacity="0.7" />
              <line x1="31" y1="34.5" x2="46" y2="34.5" stroke="#B03A2E" strokeWidth="1.3" />

              {/* Elastic Closure Band */}
              <line
                x1="59"
                y1="9"
                x2="59"
                y2="74"
                stroke="#B03A2E"
                strokeWidth="2"
              />

              {/* Crimson Bookmark Ribbon peeking from bottom */}
              <motion.path
                d="M49 74 L49 85 L52.5 81.8 L56 85 L56 74 Z"
                fill="#B03A2E"
                stroke="#181817"
                strokeWidth="1"
                strokeLinejoin="round"
                animate={{ y: hovered ? 2.5 : 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            </g>
          </svg>
        </motion.div>

        {/* Crisp Editorial Stamp Label */}
        <div className="-mt-2 mr-1 flex items-center gap-1.5 bg-paper border border-ink px-2.5 py-1 shadow-[2px_2px_0px_#181817] group-hover:bg-ink group-hover:text-paper transition-colors duration-200">
          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
          <span className="font-mono text-[9px] font-bold tracking-[0.2em] uppercase whitespace-nowrap">
            PRODUCT JOURNAL
          </span>
          <span className="font-mono text-[10px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
