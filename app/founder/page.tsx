import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";

const URL = "https://www.dramawale.com/founder";
const PHOTO = "https://www.dramawale.com/founder/rg-urvaraj-gaikwad-founder.webp";
const NAME = "RG Urvaraj Gaikwad";
const INSTAGRAM = "https://www.instagram.com/hiddenn_kalakar/";

export const metadata: Metadata = {
  title: "RG Urvaraj Gaikwad (Urvaraj Rajendra Gaikwad) — Founder, The Dramawale",
  description:
    "RG Urvaraj Gaikwad (Urvaraj Rajendra Gaikwad) is a theatre artist, writer, director and drama educator with 14 years in theatre, and the founder of The Dramawale.",
  alternates: { canonical: URL },
  keywords: [
    "RG Urvaraj Gaikwad",
    "RG Urvaraj",
    "Urvaraj RG",
    "Urvaraj Gaikwad",
    "Urvaraj Rajendra Gaikwad",
    "Urvaraj",
    "founder of The Dramawale",
    "Dramawale founder",
  ],
  openGraph: {
    title: "RG Urvaraj Gaikwad — Founder, The Dramawale",
    description: "Theatre artist, writer, director and drama educator. Founder of The Dramawale.",
    url: URL,
    type: "profile",
    images: [{ url: PHOTO, width: 1200, height: 953, alt: NAME }],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: PHOTO, alt: NAME }],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${URL}#person`,
  name: NAME,
  alternateName: [
    "RG Urvaraj",
    "Urvaraj RG",
    "Urvaraj Gaikwad",
    "Urvaraj Rajendra Gaikwad",
    "Urvaraj",
    "उर्वराज राजेंद्र गायकवाड",
    "उर्वराज गायकवाड",
  ],
  givenName: "Urvaraj",
  familyName: "Gaikwad",
  jobTitle: "Founder, The Dramawale",
  description:
    "Theatre artist, writer, director and drama educator with 14 years in theatre; founder of The Dramawale.",
  image: PHOTO,
  url: URL,
  sameAs: [INSTAGRAM],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "K. K. Wagh College of Performing Arts",
  },
  knowsAbout: ["Theatre", "Acting", "Alba Emoting", "Physical theatre", "Drama education", "Playwriting", "Theatre direction"],
  worksFor: {
    "@type": "Organization",
    name: "The Dramawale",
    url: "https://www.dramawale.com",
  },
};

const JOURNEY = [
  {
    year: "Childhood",
    text: "Drawn to the stage from a young age.",
  },
  {
    year: "2010",
    text: "Left his mechanical engineering studies to follow his love for the stage.",
  },
  {
    year: "2012",
    text: "Joined the Theatre & Drama programme at K. K. Wagh College of Performing Arts, Nashik.",
  },
  {
    year: "2018",
    text: "Selected for the one-year GOSHTARANG residential theatre fellowship.",
  },
  {
    year: "2026",
    text: "Founded The Dramawale. Wrote and directed Mahabharat and Rise Of Maratha.",
  },
];

export default function FounderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1F2340] py-20 lg:py-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(135deg, #1F2340 0%, #2E3560 45%, #7A1F2B 100%)" }}
        />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E8A33D]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <AnimatedSection direction="left">
            <div className="relative mx-auto aspect-[1200/953] w-full max-w-xl overflow-hidden rounded-3xl border-2 border-[#C9A24B]/50 shadow-2xl">
              <Image
                src="/founder/rg-urvaraj-gaikwad-founder.webp"
                alt="RG Urvaraj Gaikwad, founder of The Dramawale"
                fill
                priority
                sizes="(min-width: 1024px) 576px, 90vw"
                className="object-cover"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#E8A33D]">
              Meet the Founder
            </p>
            <h1 className="mb-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              RG Urvaraj Gaikwad
            </h1>
            <p className="mb-6 text-lg font-semibold text-[#F4C5A0]">
              Founder, The Dramawale · Writer · Director · Theatre Educator
            </p>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-white/75">
              RG Urvaraj Gaikwad (Urvaraj Rajendra Gaikwad) is a theatre artist, writer, director
              and drama educator, and the founder of The Dramawale. Drawn to the stage since
              childhood, he brings 14 years of theatre experience to his work.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" variant="white">
                <Link href="/shows" className="group">
                  See His Productions
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="white-outline">
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  @hiddenn_kalakar
                </a>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Story */}
      <section className="bg-[#FBF6EE] py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <AnimatedSection direction="left">
            <h2 className="mb-5 font-display text-3xl font-bold text-[#7A1F2B] sm:text-4xl">
              The Journey
            </h2>
            <p className="mb-4 leading-relaxed text-[#4A4A4A]">
              In 2010, he left his mechanical engineering studies to follow his love for the stage.
              In 2012, he joined the Theatre &amp; Drama programme at K. K. Wagh College of
              Performing Arts, Nashik. There he trained under renowned play director Sachin Shinde
              and was mentored by Bollywood actors Atul Kulkarni and Geetanjali Kulkarni, and by
              Neha Chocksy.
            </p>
            <p className="mb-10 leading-relaxed text-[#4A4A4A]">
              In 2018, he was selected for the one-year GOSHTARANG residential theatre fellowship.
            </p>

            <h2 className="mb-5 font-display text-3xl font-bold text-[#7A1F2B] sm:text-4xl">
              The Method
            </h2>
            <p className="mb-10 leading-relaxed text-[#4A4A4A]">
              His teaching combines practical Alba Emoting, a scientifically researched technique
              for producing and controlling emotions, with physical theatre. The aim is to give
              actors real tools in place of guesswork.
            </p>

            <h2 className="mb-5 font-display text-3xl font-bold text-[#7A1F2B] sm:text-4xl">
              The Dramawale
            </h2>
            <p className="leading-relaxed text-[#4A4A4A]">
              In 2026, he founded The Dramawale to bring serious, joyful drama education to
              students and schools. He wrote and directed the stage productions{" "}
              <Link href="/shows#mahabharat" className="font-semibold text-[#7A1F2B] underline-offset-4 hover:underline">
                Mahabharat
              </Link>{" "}
              and{" "}
              <Link href="/shows#rise-of-maratha" className="font-semibold text-[#7A1F2B] underline-offset-4 hover:underline">
                Rise Of Maratha
              </Link>
              , performed by young actors.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <ol className="relative space-y-8 border-l-2 border-[#C9A24B]/50 pl-8">
              {JOURNEY.map((step) => (
                <li key={step.year} className="relative">
                  <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-[#FBF6EE] bg-[#E8A33D]" />
                  <p className="font-display text-xl font-bold text-[#7A1F2B]">{step.year}</p>
                  <p className="text-[#4A4A4A]">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/founder/rg-urvaraj-gaikwad-with-students.webp"
                alt="RG Urvaraj Gaikwad with young actors in costume after a show"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-[#7A1F2B] py-20">
        <AnimatedSection className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Quote className="mx-auto mb-6 h-10 w-10 text-[#E8A33D]/60" />
          <blockquote className="mb-6 font-display text-2xl leading-snug text-white sm:text-3xl lg:text-4xl">
            &ldquo;An artist is not the one who gives shape to art; an artist is the one whom art
            gives shape to.&rdquo;
          </blockquote>
          <p className="font-semibold uppercase tracking-widest text-[#E8A33D]">RG Urvaraj Gaikwad</p>
        </AnimatedSection>
      </section>
    </>
  );
}
