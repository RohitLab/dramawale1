"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeeOurWorkButton } from "@/components/sections/SeeOurWorkButton";

/** Curtain panel — pure CSS transform so no layout shift */
function CurtainPanel({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-y-0 w-1/2 z-10 pointer-events-none ${
        side === "left" ? "left-0 curtain-left" : "right-0 curtain-right"
      }`}
      style={{
        background:
          side === "left"
            ? "linear-gradient(to right, #5C1620, #7A1F2B 60%, #A3283A)"
            : "linear-gradient(to left, #5C1620, #7A1F2B 60%, #A3283A)",
      }}
    >
      {/* Curtain fabric texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(
            ${side === "left" ? "90deg" : "270deg"},
            rgba(201,162,75,0.4) 0px, rgba(201,162,75,0.4) 1px,
            transparent 1px, transparent 18px
          )`,
        }}
      />
      {/* Gold fringe along inner edge */}
      <div
        className={`absolute inset-y-0 w-4 ${
          side === "left" ? "right-0" : "left-0"
        } bg-gradient-to-${side === "left" ? "r" : "l"} from-transparent to-[#C9A24B]/60`}
      />
    </div>
  );
}

export function HeroSection() {
  const [curtainDone, setCurtainDone] = useState(false);

  useEffect(() => {
    // Remove curtain panels from DOM after animation to free compositing layer
    const t = setTimeout(() => setCurtainDone(true), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-64px)] flex items-center overflow-hidden bg-[#1C0609]">

      {/* ── Curtain panels (slide outward on load) ── */}
      {!curtainDone && (
        <>
          <CurtainPanel side="left" />
          <CurtainPanel side="right" />
        </>
      )}

      {/* ── Background: Kerala dance image ── */}
      <div className="absolute inset-0">
        <Image
          src="/hero-kerala.webp"
          alt="Kerala classical dance performance — Dramawale hero"
          fill
          priority
          quality={90}
          className="object-cover object-right"
          sizes="100vw"
        />
      </div>

      {/* ── Left-side text darkening gradient ── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(31,35,64,0.88)_0%,rgba(31,35,64,0.78)_55%,rgba(31,35,64,0.55)_100%)] pointer-events-none" />
      {/* ── Top/bottom vignette ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/30 via-transparent to-[#1A1A1A]/40 pointer-events-none" />

      {/* ── Decorative accents ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Stage curtain pillars */}
        <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#C9A24B]/70 via-[#C9A24B]/30 to-transparent" />
        <div className="absolute top-0 right-0 w-1.5 h-full bg-gradient-to-b from-[#C9A24B]/70 via-[#C9A24B]/30 to-transparent" />
        {/* Gold top border */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A24B]/60 to-transparent" />
        {/* Subtle warm spotlight behind text */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[55%] h-[70%] bg-[#7A1F2B]/15 rounded-full blur-3xl" />
      </div>

      {/* ── Content: text on left open space ── */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-36 lg:pb-28 w-full">
        <div className="mx-auto max-w-3xl text-center">

          {/* Centre logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="relative mx-auto mb-6 h-48 w-48 sm:h-60 sm:w-60 lg:h-72 lg:w-72 drop-shadow-[0_10px_40px_rgba(232,163,61,0.25)]"
          >
            <Image
              src="/logo-centre-900.webp"
              alt="The Dramawale Centre For Performing Arts and Culture — logo"
              fill
              priority
              sizes="(min-width: 1024px) 288px, (min-width: 640px) 240px, 192px"
              className="object-contain"
            />
          </motion.div>

          {/* Name — two centred rows */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.75 }}
            className="mb-6 font-display font-bold leading-tight text-white drop-shadow-lg"
          >
            <span className="block text-4xl sm:text-5xl lg:text-6xl tracking-tight">The Dramawale</span>
            <span className="mt-2 block text-xl sm:text-2xl lg:text-3xl tracking-tight text-white">
              Centre For Performing Arts and Culture
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.9 }}
            className="mx-auto max-w-2xl text-lg sm:text-xl text-white/80 leading-relaxed mb-8 drop-shadow"
          >
            We train actors, teachers and children on real stages — through workshops,
            rehearsals and full productions. Here, you learn theatre by doing it.
          </motion.p>

          {/* See Our Work — spotlight button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 2.0 }}
            className="mb-8"
          >
            <SeeOurWorkButton />
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.05 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-[#E8A33D] hover:bg-[#C9A24B] text-[#1F2340] font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <Link href="/academy" className="group">
                Explore Certification Courses
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border-2 border-white/60 text-white bg-transparent hover:bg-white/10 rounded-full backdrop-blur-sm transition-all"
            >
              <Link href="/school-services">Collaborate With Us</Link>
            </Button>
          </motion.div>

          <p className="mt-3 text-sm text-white/60">For schools, festivals and artists</p>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2.2 }}
            className="flex items-center justify-center gap-3 mt-8 flex-wrap"
          >
            {["Theatre Performance", "Competitions Participations", "3 Certifications"].map((badge) => (
              <span
                key={badge}
                className="text-xs font-semibold text-[#E8A33D] bg-[#E8A33D]/10 border border-[#E8A33D]/30 px-3 py-1.5 rounded-full backdrop-blur-sm"
              >
                ✓ {badge}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
