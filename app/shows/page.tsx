import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { ShowGallery } from "@/components/sections/ShowGallery";
import { SHOWS } from "@/lib/shows";

const URL = "https://www.dramawale.com/shows";
const OG = "https://www.dramawale.com/shows/mahabharat-s2-45.webp";

export const metadata: Metadata = {
  title: "Our Shows — Mahabharat & Rise Of Maratha | Dramawale",
  description:
    "Photo gallery of Dramawale stage productions: Mahabharat and Rise Of Maratha, performed by young actors with live music, stage combat and cinematic set design.",
  alternates: { canonical: URL },
  keywords: [
    "Dramawale shows",
    "Mahabharat stage play",
    "Rise Of Maratha play",
    "Shivaji Maharaj drama",
    "school drama production",
    "children theatre Nashik",
  ],
  openGraph: {
    title: "Our Shows — Mahabharat & Rise Of Maratha | Dramawale",
    description: "Photos from Dramawale stage productions: Mahabharat and Rise Of Maratha.",
    url: URL,
    type: "website",
    images: [{ url: OG, width: 1600, height: 900, alt: "Mahabharat stage play by Dramawale" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: OG, alt: "Mahabharat stage play by Dramawale" }],
  },
};

export default function ShowsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#1C1C1C] py-24 lg:py-32">
        <Image
          src="/shows/mahabharat-s2-36.webp"
          alt="Mahabharat stage play by Dramawale: silhouettes before a burning battlefield"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#E8A33D]">
              From Our Stage
            </p>
            <h1 className="mb-6 font-display text-5xl font-bold leading-tight text-white sm:text-6xl">
              Our Shows
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-white/75">
              Real productions, real young actors. Take a look at the moments our students
              created on stage.
            </p>
            <div className="flex flex-wrap gap-3">
              {SHOWS.map((show) => (
                <a
                  key={show.slug}
                  href={`#${show.slug}`}
                  className="rounded-full border border-[#C9A24B]/60 px-5 py-2 text-sm font-semibold text-[#FBF6EE] transition-colors hover:bg-[#C9A24B] hover:text-[#1F2340]"
                >
                  {show.title}
                </a>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* One section per show */}
      {SHOWS.map((show, idx) => (
        <section
          key={show.slug}
          id={show.slug}
          className={`scroll-mt-20 py-20 ${idx % 2 === 0 ? "bg-[#FBF6EE]" : "bg-white"}`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="mb-10 max-w-3xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#E8A33D]">
                {show.tagline}
              </p>
              <h2 className="mb-4 font-display text-4xl font-bold text-[#7A1F2B] sm:text-5xl">
                {show.title}
              </h2>
              <p className="text-lg leading-relaxed text-[#4A4A4A]">{show.description}</p>
            </AnimatedSection>
            <ShowGallery photos={show.photos} title={show.title} />
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-[#7A1F2B] py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Want a show like this at your school?
          </h2>
          <p className="mb-8 text-lg text-white/75">
            Talk to Dramawale about preparing your students for a full stage production.
          </p>
          <Button asChild size="lg" variant="white">
            <Link href="/contact" className="group">
              Talk to Us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
