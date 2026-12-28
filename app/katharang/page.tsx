import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Heart, Star, Users, BookOpen, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "KATHARANG — Drama Fellowship for Underprivileged Children | Dramawale",
  description:
    "KATHARANG is Dramawale's social impact fellowship bringing theatre, storytelling, and drama to underprivileged and tribal children through stories, theatre games and community performances.",
  alternates: {
    canonical: "https://www.dramawale.com/katharang",
  },
  keywords: ["drama for underprivileged children", "KATHARANG fellowship", "theatre social impact India", "drama outreach program", "storytelling tribal children", "performing arts NGO India"],
  openGraph: {
    title: "KATHARANG — Drama Fellowship for Underprivileged Children",
    description: "Bringing theatre, storytelling and drama to underprivileged and tribal children, ending in a community performance.",
    url: "https://www.dramawale.com/katharang",
    type: "website",
    images: [
      {
        url: "https://www.dramawale.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "KATHARANG — Drama Fellowship for Underprivileged Children by Dramawale",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: "https://www.dramawale.com/og-image.jpg",
        alt: "KATHARANG — Drama Fellowship for Underprivileged Children by Dramawale",
      },
    ],
  },
};

const IMPACT_STATS = [
  { value: "📖", label: "Children's stories, performed" },
  { value: "🎭", label: "Theatre games & improvisation" },
  { value: "🏡", label: "Rural & tribal communities" },
  { value: "🎤", label: "Ends in a community performance" },
];

export default function KatharangPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#1C1C1C] py-24 lg:py-32 overflow-hidden min-h-[560px]">
        {/* Background image */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[64%] lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]">
          <Image
            src="/images/katharang-workshop.webp"
            alt="RG Urvaraj Gaikwad leading a storytelling and drama session with children"
            fill
            sizes="(min-width: 1024px) 64vw, 100vw"
            className="object-cover object-[50%_30%]"
            priority
            quality={85}
          />
        </div>
        {/* Dark gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30 pointer-events-none" />
        {/* Extra warm glow accents */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#A63245]/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#C4623A]/15 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <Heart className="w-5 h-5 text-[#C4623A]" />
              <p className="text-[#C4623A] text-sm font-semibold uppercase tracking-widest">
                Social Impact Initiative
              </p>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              KATHARANG
            </h1>
            <p className="text-white/70 text-xl leading-relaxed mb-8 max-w-2xl">
              <span className="italic font-display text-[#F4C5A0]">&ldquo;Katha&rdquo;</span> — story.{" "}
              <span className="italic font-display text-[#F4C5A0]">&ldquo;Rang&rdquo;</span> — colour.
              <br className="hidden sm:block" />
              A fellowship programme bringing the power of drama and storytelling to
              underprivileged and tribal children who need it most.
            </p>
            <Button asChild size="lg" variant="terracotta">
              <Link href="/contact" className="group">
                Support KATHARANG
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>


      {/* Mission */}
      <section className="py-20 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-5">
                Drama as a Tool for
                <span className="text-[#7C1D2F] italic"> Healing & Empowerment</span>
              </h2>
              <p className="text-[#4A4A4A] leading-relaxed mb-4">
                In rural communities, tribal hamlets, and urban slums across India,
                thousands of children are denied access to the arts. KATHARANG exists
                to change that — one story at a time.
              </p>
              <p className="text-[#4A4A4A] leading-relaxed mb-4">
                Our volunteer educators spend weeks embedded in communities, running
                daily drama workshops, storytelling circles, and performance rehearsals.
                Children learn to express, to imagine, to believe in their own voices.
              </p>
              <p className="text-[#4A4A4A] leading-relaxed">
                The programme culminates in a community performance — a moment of joy,
                pride, and visibility for children who are too often invisible.
              </p>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div className="grid grid-cols-2 gap-4">
                {IMPACT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white rounded-2xl border border-[#E2D8CC] p-6 text-center shadow-sm"
                  >
                    <div className="font-display text-4xl font-bold text-[#7C1D2F] mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-[#4A4A4A]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 bg-[#F0E9DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-4">
              What the Fellowship Involves
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: BookOpen, title: "Storytelling Workshops", desc: "Daily 2-hour sessions exploring local folk tales, personal narratives, and improvised stories." },
              { icon: Users, title: "Ensemble Building", desc: "Group exercises that build trust, collaboration, and a sense of belonging among participants." },
              { icon: Star, title: "Performance Coaching", desc: "Guided rehearsals culminating in a final community show — often the first public performance for these children." },
              { icon: Heart, title: "Wellbeing Integration", desc: "Drama used as a therapeutic tool — safe space for emotional expression, identity exploration, and joy." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={item.title} delay={i * 0.1}>
                  <div className="bg-white rounded-2xl border border-[#E2D8CC] p-6 shadow-sm h-full">
                    <div className="w-10 h-10 rounded-xl bg-[#7C1D2F]/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#7C1D2F]" />
                    </div>
                    <h3 className="font-semibold text-[#1C1C1C] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed">{item.desc}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Internal link: teacher pathway */}
      <section className="py-10 bg-[#FBF6EE] border-t border-[#E2D8CC]" aria-label="Drama educator pathway">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#4A4A4A] text-base mb-3">Want to become a drama educator and create social impact?</p>
          <Link href="/teacher-training" className="inline-flex items-center gap-2 text-[#7A1F2B] font-semibold hover:underline text-lg">
            Become a Certified Drama Educator &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
