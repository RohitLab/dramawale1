import type { Metadata } from "next";
import Link from "next/link";
import { Lightbulb, Calendar, UserCheck, Trophy, Music, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Collaborate — Productions, Workshops & Festivals | Dramawale",
  description:
    "Collaborate with The Dramawale Centre For Performing Arts and Culture: annual school productions, drama clubs and workshops, long-term drama programmes, and nukkad natak and mime festivals. For schools, festivals and artists.",
  alternates: { canonical: "https://www.dramawale.com/school-services" },
  keywords: ["school annual day drama production", "drama workshops for schools", "Nukkad Natak competition", "drama club for schools", "theatre collaboration Nashik", "school play director Maharashtra"],
  openGraph: {
    title: "Collaborate With The Dramawale",
    description: "Annual productions, drama clubs, workshops and festivals — for schools, festivals and artists.",
    url: "https://www.dramawale.com/school-services",
    type: "website",
    images: [
      {
        url: "https://www.dramawale.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Collaborate With The Dramawale",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: "https://www.dramawale.com/og-image.jpg",
        alt: "Collaborate With The Dramawale",
      },
    ],
  },
};

const SERVICES = [
  {
    icon: Calendar,
    title: "Annual Production",
    description: "We write, direct and stage your school's annual day or a full-length play — from the script and rehearsals to sets, costumes and the final show.",
    features: ["Script writing & direction", "Rehearsals with your students", "Sets, costumes & stage management"],
  },
  {
    icon: Lightbulb,
    title: "Drama Club & Workshops",
    description: "Regular drama clubs and short workshops where students learn by doing — theatre games, improvisation and scene work, ending in a performance.",
    features: ["Weekly drama club", "Short-term workshops", "End-of-term showcase"],
  },
  {
    icon: UserCheck,
    title: "Long-term Drama Programme",
    description: "A trained Dramawale drama teacher works with your school through the year, building a drama culture that ends in productions on your own stage.",
    features: ["Trained drama teacher on campus", "Year-round programme", "A production every term"],
  },
];

const COMPETITIONS = [
  {
    icon: Trophy,
    name: "Nukkad Natak Festival",
    description: "A street theatre competition for school students — social awareness, community storytelling and raw dramatic energy, performed live.",
    format: "Inter-school · Annual",
    age: "Classes 6–12",
  },
  {
    icon: Music,
    name: "Mime & Movement Festival",
    description: "A silent stage competition celebrating physical expression, mime artistry, and non-verbal storytelling — building body language mastery in young performers.",
    format: "Inter-school · Annual",
    age: "Classes 4–10",
  },
];

export default function SchoolServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="For Schools, Festivals & Artists"
        headline={<>Let&apos;s Create <span className="text-[#E8A33D] italic">Theatre Together</span></>}
        subheadline="We bring productions, workshops and stage experience to your school, festival or project — and put your people on stage."
        imageSrc="/school-hero.webp"
        imageAlt="Grand theatre production at Kalidasa Mahotsav — school event by Dramawale"
        imagePosition="center top"
      >
        <Button asChild size="lg" className="bg-[#E8A33D] hover:bg-[#C9A24B] text-[#1F2340] font-bold rounded-full shadow-lg hover:-translate-y-0.5 transition-all">
          <Link href="/contact" className="group">
            Start a Collaboration
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </PageHero>

      {/* Services */}
      <section className="py-20 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-4">Ways to Collaborate</h2>
            <p className="text-[#4A4A4A] text-lg max-w-2xl mx-auto">Every collaboration ends the same way: on stage, in front of an audience.</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <AnimatedSection key={service.title} delay={i * 0.1}>
                  <div className="bg-white rounded-2xl border border-[#E2D8CC] p-8 h-full shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-[#7C1D2F]/10 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-[#7C1D2F]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1C1C1C] mb-3">{service.title}</h3>
                    <p className="text-[#4A4A4A] text-sm leading-relaxed mb-5">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-[#4A4A4A]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#7C1D2F] flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Competitions */}
      <section id="competitions" className="py-20 bg-[#F0E9DF]" aria-label="Signature Drama Competitions">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-4">Festivals &amp; Competitions</h2>
            <p className="text-[#4A4A4A] text-lg max-w-xl mx-auto">Platforms for young performers to compete, grow and shine.</p>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {COMPETITIONS.map((comp, i) => {
              const Icon = comp.icon;
              return (
                <AnimatedSection key={comp.name} delay={i * 0.15}>
                  <div className="bg-white rounded-2xl border border-[#E2D8CC] p-8 shadow-sm">
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-[#A63245] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#1C1C1C]">{comp.name}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-[#C4623A] font-semibold bg-[#C4623A]/10 px-2 py-0.5 rounded-full">{comp.age}</span>
                          <span className="text-xs text-[#4A4A4A]">{comp.format}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-[#4A4A4A] text-sm leading-relaxed">{comp.description}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
          <AnimatedSection delay={0.3} className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/contact" className="group">
                Register Your School
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* Internal link: teacher certification */}
      <section className="py-10 bg-[#FAF6F0] border-t border-[#E2D8CC]" aria-label="Teacher certification pathway">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#4A4A4A] text-base mb-3">All our drama educators are professionally trained and certified.</p>
          <Link href="/teacher-training" className="inline-flex items-center gap-2 text-[#7A1F2B] font-semibold hover:underline text-lg">
            Learn about the Certified Drama Educator (CDE) Programme &rarr;
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
