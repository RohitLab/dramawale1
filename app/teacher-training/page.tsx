import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, BookOpen, Users, Award, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";

const BASE_URL = "https://www.dramawale.com";

// Structured data: CDE as a professional certification course
const cdeSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Certified Drama Educator (CDE) Programme",
  description:
    "A 6-month hands-on drama teacher training programme. 200+ hours of practical work: running drama classes, leading workshops and directing a full school production.",
  provider: {
    "@type": "EducationalOrganization",
    name: "Dramawale",
    sameAs: BASE_URL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nashik",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "onsite",
    duration: "P6M",
    courseWorkload: "PT200H",
  },
  url: `${BASE_URL}/teacher-training`,
  educationalLevel: "Professional",
  inLanguage: ["en", "hi"],
  teaches: ["Running a Drama Class", "Facilitation Leadership", "Directing School Productions"],
  occupationalCredentialAwarded: "Certified Drama Educator (CDE)",
};

export const metadata: Metadata = {
  title: "Certified Drama Educator (CDE) Programme \u2014 Teacher Training | Dramawale",
  description:
    "Become a Certified Drama Educator (CDE) with Dramawale\u2019s 6-month professional teacher training programme. Hands-on, production-based training: run drama classes, lead workshops and direct a full school production. Based in Nashik, Maharashtra.",
  alternates: { canonical: `${BASE_URL}/teacher-training` },
  keywords: [
    "drama teacher training India",
    "Certified Drama Educator",
    "CDE certification",
    "hands-on drama teacher training",
    "theatre teacher certification Maharashtra",
    "school production training",
  ],
  openGraph: {
    title: "Certified Drama Educator (CDE) Programme \u2014 Dramawale",
    description:
      "Hands-on drama teacher training. 6 months, 200+ practical hours, ending with a full school production.",
    url: `${BASE_URL}/teacher-training`,
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Certified Drama Educator Programme \u2014 Dramawale Teacher Training",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        alt: "Certified Drama Educator Programme \u2014 Dramawale Teacher Training",
      },
    ],
  },
};


const ELIGIBILITY = [
  "Graduate in any stream (Arts preferred)",
  "Passion for theatre, storytelling, or performing arts",
  "Minimum 1 year experience in teaching or youth work",
  "Completion of Level 01 Foundations (or equivalent experience)",
];

const OUTCOMES = [
  "Dramawale CDE Certificate",
  "Direct a full school production as your final project",
  "Opportunities to work on Dramawale productions and collaborations",
  "Ongoing professional development workshops",
  "Access to Dramawale's script library",
];

const MODULES = [
  { icon: BookOpen, name: "Running a Drama Class", desc: "Warm-ups, theatre games, improvisation and scene work — practical tools to get every child onto the stage." },
  { icon: Users, name: "Facilitation & Leadership", desc: "Running workshops, managing groups, building ensemble culture, and creating psychologically safe creative spaces." },
  { icon: Award, name: "Production Planning", desc: "Choosing the play, casting, rehearsal schedules, sets, costumes and staging an annual day or full production." },
];

export default function TeacherTrainingPage() {
  return (
    <>
      {/* CDE Course structured data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(cdeSchema) }} />
      {/* CDE Course structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cdeSchema) }}
      />
      <PageHero
        eyebrow="For Educators"
        headline={<>Certified Drama <span className="text-[#E8A33D] italic">Educator Programme</span></>}
        subheadline="Hands-on training for drama teachers — learn to run drama classes, lead workshops and direct full school productions, by doing it."
        imageSrc="/teacher-hero.webp"
        imageAlt="Theatre rehearsal with red curtain — Dramawale teacher training"
        imagePosition="center"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" className="bg-[#E8A33D] hover:bg-[#C9A24B] text-[#1F2340] font-bold rounded-full shadow-lg hover:-translate-y-0.5 transition-all">
            <Link href="/contact" className="group">
              Apply Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild size="lg" className="border-2 border-white/60 text-white bg-transparent hover:bg-white/10 rounded-full backdrop-blur-sm transition-all">
            <Link href="/academy">View Acting Courses</Link>
          </Button>
        </div>
      </PageHero>

      {/* Programme Overview */}
      <section className="py-20 bg-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20">
            {[
              { value: "6", unit: "Months", label: "Duration" },
              { value: "200+", unit: "Hours", label: "Training" },
              { value: "1", unit: "Full", label: "Production" },
              { value: "100%", unit: "Practical", label: "On the floor" },
            ].map((stat) => (
              <AnimatedSection key={stat.label}>
                <div className="bg-white border border-[#E2D8CC] rounded-2xl p-6 text-center shadow-sm">
                  <div className="font-display text-3xl font-bold text-[#7C1D2F]">{stat.value}</div>
                  <div className="text-xs font-semibold text-[#C4623A] uppercase tracking-widest">{stat.unit}</div>
                  <div className="text-xs text-[#4A4A4A] mt-1">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Modules */}
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-4">Core Training Modules</h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {MODULES.map((mod, i) => {
              const Icon = mod.icon;
              return (
                <AnimatedSection key={mod.name} delay={i * 0.1}>
                  <div className="bg-white rounded-2xl border border-[#E2D8CC] p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all h-full">
                    <div className="w-12 h-12 rounded-xl bg-[#7C1D2F]/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-[#7C1D2F]" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#1C1C1C] mb-2">{mod.name}</h3>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed">{mod.desc}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Eligibility + Outcomes */}
          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedSection>
              <div className="bg-[#7C1D2F] rounded-2xl p-8 h-full">
                <h3 className="font-display text-xl font-bold text-white mb-5">Eligibility</h3>
                <ul className="space-y-3">
                  {ELIGIBILITY.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-[#F4C5A0] mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="bg-[#F0E9DF] border border-[#E2D8CC] rounded-2xl p-8 h-full">
                <h3 className="font-display text-xl font-bold text-[#1C1C1C] mb-5">Programme Outcomes</h3>
                <ul className="space-y-3">
                  {OUTCOMES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A4A4A]">
                      <CheckCircle2 className="w-4 h-4 text-[#7C1D2F] mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Internal link: student pathway */}
      <section className="py-10 bg-[#FBF6EE] border-t border-[#E2D8CC]" aria-label="Student acting courses pathway">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#4A4A4A] text-base mb-3">Not yet a teacher? Start with our student acting courses.</p>
          <Link href="/academy" className="inline-flex items-center gap-2 text-[#7A1F2B] font-semibold hover:underline text-lg">
            Explore Acting Courses at the Dramawale Academy &rarr;
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
