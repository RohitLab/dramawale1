"use client";

import Link from "next/link";
import Image from "next/image";
import { GraduationCap, Drama, Handshake, Heart, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const PILLARS = [
  {
    number: "01",
    icon: GraduationCap,
    title: "Academy & Certification",
    description:
      "Three progressive levels of acting and drama training — Foundations, Advanced Acting, and Actor's Siddhi — plus the Certified Drama Educator programme for teachers.",
    href: "/academy",
    image: "/pillars/academy-certification-photo.webp",
    tag: "Learn",
  },
  {
    number: "02",
    icon: Drama,
    title: "Stage Productions",
    description:
      "Full-length productions like Mahabharat, Rise Of Maratha and Main Thik Hu…, written and directed by our founder and performed by students on real stages.",
    href: "/shows",
    image: "/pillars/stage-productions-photo-v2.webp",
    tag: "Watch",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Collaborations",
    description:
      "We collaborate with schools, festivals and artists — annual productions, drama clubs, workshops, nukkad natak festivals and competitions, and long-term drama programmes led by trained educators.",
    href: "/school-services",
    image: "/pillars/collaborations-photo.webp",
    tag: "For Schools, Festivals & Artists",
  },
  {
    number: "04",
    icon: Heart,
    title: "KATHARANG Social Impact",
    description:
      "A fellowship programme dedicated to bringing theatre and storytelling to underprivileged and tribal children, using drama as a tool for healing and empowerment.",
    href: "/katharang",
    image: "/pillars/katharang-photo-v2.webp",
    tag: "Social Impact",
  },
];

export function PillarsSection() {
  return (
    <section className="py-24 bg-[#FBF6EE] relative overflow-hidden">
      {/* Subtle warm radial */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{ background: "radial-gradient(ellipse at 80% 20%, rgba(232,163,61,0.08) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-[#E8A33D] text-sm font-bold uppercase tracking-widest mb-3">
            What We Do
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#7A1F2B] mb-4">
            Four Pillars of Theatrical Excellence
          </h2>
          <p className="text-[#4A4A4A] text-lg max-w-2xl mx-auto leading-relaxed">
            Learn it, watch it, create it — every part of our work ends on a stage.
          </p>
        </motion.div>

        {/* Card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={pillar.href} className="group block h-full">
                  <div className="stage-card h-full relative overflow-hidden">
                    <div className="relative aspect-[8/5] overflow-hidden border-b border-[#E2D4B8]">
                      <Image
                        src={pillar.image}
                        alt={pillar.title}
                        fill
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-8">
                    {/* Gold corner accent */}
                    <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute top-0 right-0 w-full h-full"
                        style={{
                          background: "linear-gradient(135deg, transparent 50%, rgba(201,162,75,0.12) 50%)"
                        }}
                      />
                    </div>

                    <div className="flex items-start justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#FBF6EE] border border-[#E2D4B8] flex items-center justify-center group-hover:bg-[#7A1F2B] group-hover:border-[#7A1F2B] transition-all duration-300">
                        <Icon className="w-5 h-5 text-[#7A1F2B] group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-xs font-semibold text-[#C9A24B] bg-[#C9A24B]/10 border border-[#C9A24B]/25 px-2.5 py-1 rounded-full">
                        {pillar.tag}
                      </span>
                    </div>

                    <div className="mb-1">
                      <span className="font-display text-5xl font-bold text-[#E2D4B8] select-none">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#1A1A1A] mb-3 leading-tight group-hover:text-[#7A1F2B] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-[#4A4A4A] text-sm leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    <div className="flex items-center gap-1.5 text-[#7A1F2B] text-sm font-semibold">
                      Learn more
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
