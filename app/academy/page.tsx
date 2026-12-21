import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight, Star, Zap, Crown } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";

const BASE_URL = "https://www.dramawale.com";

// Course structured data for the Academy page
const courseListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Dramawale Drama Certification Courses",
  url: `${BASE_URL}/academy`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Course",
        name: "Foundations of Drama",
        description:
          "Voice, body, improvisation, scene work and Nukkad Natak basics, ending in a live showcase on stage. 3-month weekend programme.",
        provider: { "@type": "Organization", name: "Dramawale", sameAs: BASE_URL },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", duration: "P3M" },
        url: `${BASE_URL}/academy`,
        educationalLevel: "Beginner",
        inLanguage: ["en", "hi"],
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Course",
        name: "Advanced Acting",
        description:
          "Stanislavski & method acting, monologues, camera acting and creating an original play, ending in a public performance. 6-month intensive programme.",
        provider: { "@type": "Organization", name: "Dramawale", sameAs: BASE_URL },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", duration: "P6M" },
        url: `${BASE_URL}/academy`,
        educationalLevel: "Intermediate",
        inLanguage: ["en", "hi"],
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Course",
        name: "Actor's Siddhi",
        description:
          "Classical Indian theatre, directing, ensemble leadership and audition preparation, ending in a full-length stage production. 12-month programme.",
        provider: { "@type": "Organization", name: "Dramawale", sameAs: BASE_URL },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "onsite", duration: "P12M" },
        url: `${BASE_URL}/academy`,
        educationalLevel: "Advanced",
        inLanguage: ["en", "hi"],
      },
    },
  ],
};

export const metadata: Metadata = {
  title: "Drama & Acting Certification Courses \u2014 Dramawale Academy",
  description:
    "Join Dramawale Academy\u2019s three-tier certification programme in Nashik: Foundations of Drama (3 months), Advanced Acting (6 months), and Actor\u2019s Siddhi (12 months). Practical, production-based acting training — every level ends on a live stage.",
  alternates: { canonical: `${BASE_URL}/academy` },
  keywords: [
    "acting courses Nashik",
    "drama certification India",
    "theatre training Maharashtra",
    "acting classes for students",
    "Dramawale Academy",
  ],
  openGraph: {
    title: "Drama & Acting Certification Courses \u2014 Dramawale Academy",
    description:
      "Three-tier practical drama training: Foundations, Advanced Acting, and Actor\u2019s Siddhi. Every level ends with a live production.",
    url: `${BASE_URL}/academy`,
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Dramawale Academy \u2014 Drama & Acting Certification Courses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        alt: "Dramawale Academy \u2014 Drama & Acting Certification Courses",
      },
    ],
  },
};

const LEVELS = [
  {
    icon: Star,
    level: "Level 01",
    certificate: "/certificates/level-1-foundation-certificate.webp",
    name: "Foundations of Drama",
    tagline: "Where Every Journey Begins",
    duration: "3 Months",
    format: "Weekends · In-person",
    color: "#C4623A",
    highlights: [
      "Theatre games and warm-ups",
      "Voice modulation and body language",
      "Improvisation and scene work",
      "Script reading and building a character",
      "Public speaking and stage confidence",
      "Nukkad Natak & street theatre basics",
    ],
    showcase: "A live showcase of scenes and a short nukkad natak before an audience.",
    outcome: "Graduate with a Dramawale Foundation Certificate and the confidence to perform on any stage.",
  },
  {
    icon: Zap,
    level: "Level 02",
    certificate: "/certificates/level-2-advanced-acting-certificate.webp",
    name: "Advanced Acting",
    tagline: "Deepen Your Craft",
    duration: "6 Months",
    format: "Weekends · Intensive In-person",
    color: "#A63245",
    highlights: [
      "Stanislavski & method acting techniques",
      "Emotional memory and sense recall",
      "Monologue and duologue masterclasses",
      "Camera acting and screen presence",
      "Backstage, sets and production work",
      "Original play development",
    ],
    showcase: "Monologues, duologues and an original one-act play, performed in public.",
    outcome: "Earn the Advanced Acting Certification and the chance to perform in Dramawale productions.",
  },
  {
    icon: Crown,
    level: "Level 03",
    certificate: "/certificates/level-3-actors-siddhi-certificate.webp",
    name: "Actor's Siddhi",
    tagline: "Mastery & Mentorship",
    duration: "12 Months",
    format: "Full Programme · In-person",
    color: "#7C1D2F",
    highlights: [
      "Classical Indian theatre traditions",
      "Directing and ensemble leadership",
      "Directing a full production",
      "Professional audition preparation",
      "Mentorship from working theatre artists",
      "Final full-length stage production",
    ],
    showcase: "A full-length stage production, rehearsed, staged and performed by the batch.",
    outcome: "Complete Dramawale's highest honour — Actor's Siddhi — and qualify for our Certified Drama Educator (CDE) pathway.",
  },
];

export default function AcademyPage() {
  return (
    <>
      {/* Course structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListSchema) }} />
      {/* Course structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListSchema) }}
      />
      <PageHero
        eyebrow="Dramawale Academy"
        headline={<>Certification Courses in <span className="text-[#E8A33D] italic">Drama & Acting</span></>}
        subheadline="Three progressive levels of professional drama training — designed for aspiring actors, confident communicators, and passionate educators. Learn by doing — every level ends with a live stage production."
        imageSrc="/academy-hero.webp"
        imageAlt="Students performing in an ensemble theatre production — Dramawale Academy"
        imagePosition="center"
      >
        <Button asChild size="lg" className="bg-[#E8A33D] hover:bg-[#C9A24B] text-[#1F2340] font-bold rounded-full shadow-lg hover:-translate-y-0.5 transition-all">
          <Link href="/contact" className="group">
            Enrol Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </PageHero>

      {/* Levels */}
      <section className="py-20 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {LEVELS.map((level, i) => {
              const Icon = level.icon;
              return (
                <AnimatedSection key={level.level} delay={i * 0.1}>
                  <div className="bg-white rounded-2xl border border-[#E2D8CC] overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                    <div className="grid lg:grid-cols-5 gap-0">
                      <div className="lg:col-span-2 p-5 lg:p-6 flex flex-col" style={{ backgroundColor: level.color }}>
                        <div className="mb-4 text-center">
                          <p className="text-white/75 text-xs font-semibold uppercase tracking-widest mb-1">{level.level}</p>
                          <h2 className="font-display text-2xl lg:text-3xl font-bold text-white">{level.name}</h2>
                        </div>
                        <a
                          href={level.certificate.replace(".webp", "-portrait.webp")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative block flex-1 aspect-[1131/1600] lg:aspect-auto lg:min-h-[560px]"
                          aria-label={`View the ${level.name} certificate`}
                        >
                          <Image
                            src={level.certificate.replace(".webp", "-portrait.webp")}
                            alt={`${level.name} certificate`}
                            fill
                            sizes="(min-width: 1024px) 480px, 95vw"
                            className="object-contain drop-shadow-2xl transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </a>
                      </div>
                      <div className="lg:col-span-3 p-8 lg:p-10">
                        <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                          <span className="italic text-[#4A4A4A]">{level.tagline}</span>
                          <span className="flex items-center gap-2 font-semibold text-[#7C1D2F]">
                            <Icon className="w-4 h-4" /> {level.duration}
                          </span>
                          <span className="text-[#4A4A4A]">{level.format}</span>
                        </div>
                        <h3 className="font-semibold text-[#1C1C1C] mb-4 text-sm uppercase tracking-widest">What You Will Do</h3>
                        <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                          {level.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A4A4A]">
                              <CheckCircle2 className="w-4 h-4 text-[#7C1D2F] mt-0.5 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                        <div className="mb-4 rounded-xl bg-[#7C1D2F] p-4 text-white">
                          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#E8A33D]">🎭 Final Showcase</p>
                          <p className="text-sm leading-relaxed text-white/90">{level.showcase}</p>
                        </div>
                        <div className="bg-[#FAF6F0] rounded-xl p-4 border border-[#E2D8CC] grid sm:grid-cols-[1fr_220px] gap-4 items-center">
                          <div>
                            <p className="text-sm font-semibold text-[#7C1D2F] mb-1">Programme Outcome</p>
                            <p className="text-sm text-[#4A4A4A] leading-relaxed">{level.outcome}</p>
                          </div>
                          <a
                            href={level.certificate}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block"
                            aria-label={`View the ${level.name} certificate`}
                          >
                            <Image
                              src={level.certificate}
                              alt={`${level.name} certificate — The Dramawale Centre For Performing Arts and Culture`}
                              width={1600}
                              height={1131}
                              sizes="220px"
                              className="w-full h-auto rounded-md border border-[#E2D8CC] shadow-sm transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span className="mt-1.5 block text-center text-xs font-semibold text-[#7C1D2F]">Your certificate →</span>
                          </a>
                        </div>
                        <Button asChild size="sm" className="mt-6 w-fit">
                          <Link href="/contact">Apply for This Level</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Internal link: educator pathway */}
      <section className="py-10 bg-[#FBF6EE] border-t border-[#E2D8CC]" aria-label="Drama educator pathway">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#4A4A4A] text-base mb-3">Passionate about drama and education?</p>
          <Link href="/teacher-training" className="inline-flex items-center gap-2 text-[#7A1F2B] font-semibold hover:underline text-lg">
            Want to teach drama? Explore our Certified Drama Educator programme &rarr;
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
