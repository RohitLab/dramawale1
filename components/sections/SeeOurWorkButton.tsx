"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const THUMBS = [
  { src: "/shows/mahabharat-s2-33.webp", alt: "Mahabharat — Krishna on stage" },
  { src: "/founder/rama-re-prize-2026.webp", alt: "Rama Re — state prize" },
  { src: "/founder/main-thik-hu-rangmancham-2026.webp", alt: "Main Thik Hu… at RANGMANCHAM" },
  { src: "/shows/rise-of-maratha-02.webp", alt: "Rise Of Maratha" },
];

export function SeeOurWorkButton() {
  return (
    <div className="relative mx-auto w-fit">
      {/* Pulsing halo */}
      <span aria-hidden className="sow-pulse absolute inset-0 rounded-full bg-[#E8A33D]/40" />

      <Link
        href="/founder#work"
        className="group relative block rounded-full p-[2.5px] sow-ring shadow-[0_0_40px_rgba(232,163,61,0.45)] transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.03]"
        aria-label="See our work — productions, awards and press"
      >
        <span className="relative flex items-center gap-3 overflow-hidden rounded-full bg-[#1C0609]/95 py-2.5 pl-3 pr-3 sm:gap-5 sm:pl-3.5">
          {/* Shine sweep */}
          <span
            aria-hidden
            className="sow-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {/* Stacked real-work thumbnails */}
          <span className="flex -space-x-3 transition-all duration-300 group-hover:-space-x-1">
            {THUMBS.map((t, i) => (
              <span
                key={t.src}
                className={`relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#E8A33D] shadow-lg sm:h-12 sm:w-12 ${i === 3 ? "hidden sm:block" : ""}`}
                style={{ zIndex: THUMBS.length - i }}
              >
                <Image src={t.src} alt={t.alt} fill sizes="48px" className="object-cover" />
              </span>
            ))}
          </span>

          {/* Text */}
          <span className="whitespace-nowrap text-left">
            <span className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E8A33D] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E8A33D]" />
              </span>
              <span className="font-display text-lg font-bold tracking-wide text-white sm:text-xl">
                See Our Work
              </span>
            </span>
            <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#F4D9A6]/85 sm:text-xs">
              Plays · Awards · Press
            </span>
          </span>

          {/* Arrow */}
          <span className="ml-1 flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#E8A33D] text-[#1C0609] transition-transform duration-300 group-hover:rotate-[-45deg] sm:h-12 sm:w-12">
            <ArrowRight className="h-5 w-5" />
          </span>
        </span>
      </Link>
    </div>
  );
}
