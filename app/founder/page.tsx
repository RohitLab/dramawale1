import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, ExternalLink, ImageIcon, Quote } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { YouTubeFacade } from "@/components/media/YouTubeFacade";
import { Button } from "@/components/ui/button";

const URL = "https://www.dramawale.com/founder";
const PHOTO = "https://www.dramawale.com/founder/rg-urvaraj-gaikwad-founder.webp";
const NAME = "RG Urvaraj Gaikwad";
const INSTAGRAM = "https://www.instagram.com/hiddenn_kalakar/";

export const metadata: Metadata = {
  title: "RG Urvaraj Gaikwad (Urvaraj Rajendra Gaikwad) — Founder, The Dramawale",
  description:
    "RG Urvaraj Gaikwad (Urvaraj Rajendra Gaikwad) is a theatre artist, writer, director and drama educator with 12+ years in theatre, and the founder of The Dramawale.",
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
    "Uravraj Gaikwad",
    "Uravraj Rajendra Gaikwad",
  ],
  award: [
    "2nd Prize for Direction, 22nd Maharashtra State Children's Drama Competition (2026) — Rama Re",
    "Yuva Kala Gaurav Puraskar 2021, Art Beats Foundation, Pune",
    "Top 20 in India, RANGMANCHAM Nukkad Natak Competition 2026, DPS Gandhinagar — Main Thik Hu… (director)",
    "Zee Gaurav 2017 nomination for set design — Moon Without Sky (dir. Sachin Shinde)",
    "GOSHTARANG Theatre Fellowship 2018–19, QUEST",
  ],
  subjectOf: [
    "https://www.freepressjournal.in/pune/nashik-school-shines-at-state-drama-competition-rama-re-wins-second-place",
    "https://marathi.abhijeetbharat.com/Encyc/2023/8/1/handabhar-chandane-and-to-rajahans-ek-one-acts-commenting-on-gruesome-reality.html",
    "https://goshtarang.in/2021/10/28/2018-2019/",
  ].map((url) => ({ "@type": "NewsArticle", url })),
  givenName: "Urvaraj",
  familyName: "Gaikwad",
  jobTitle: "Founder, The Dramawale",
  description:
    "Theatre artist, writer, director and drama educator with 12+ years in theatre; founder of The Dramawale.",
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

type Production = {
  title: string;
  year: string;
  role: string;
  credit: string;
  highlight?: string;
  detail: string;
  image?: string;
  video?: { id: string; cover: string; title: string };
  press?: { label: string; url: string };
  link?: string;
};

const PRODUCTIONS: Production[] = [
  {
    title: "Mahabharat",
    year: "2026",
    role: "Writer & Director",
    credit: "A Dramawale production",
    detail: "Wrote and directed this large-scale stage retelling of the epic, performed by young actors.",
    image: "/shows/mahabharat-s2-45.webp",
    link: "/shows#mahabharat",
  },
  {
    title: "Rise Of Maratha",
    year: "2026",
    role: "Writer & Director",
    credit: "A Dramawale production",
    detail: "Wrote and directed this historical stage production on the rise of the Maratha empire.",
    image: "/shows/rise-of-maratha-01.webp",
    link: "/shows#rise-of-maratha",
  },
  {
    title: "Main Thik Hu…",
    image: "/founder/main-thik-hu-rangmancham-2026.webp",
    year: "2026",
    role: "Director",
    credit: "RANGMANCHAM Nukkad Natak Competition · DPS Gandhinagar, Gujarat · 29 August 2026",
    highlight: "Selected in the top 20 from across India",
    detail: "Directed this nukkad natak (street play), selected among the top 20 teams from across India at the RANGMANCHAM competition. Production support: The Dramawale Centre For Performing Arts and Culture.",
  },
  {
    title: "Rama Re",
    image: "/founder/rama-re-prize-2026.webp",
    year: "2026",
    role: "Director",
    credit: "22nd Maharashtra State Children's Drama Competition",
    highlight: "2nd Prize for Direction",
    detail: "Directed this children's play and won the second prize for direction in the state competition organised by the Government of Maharashtra.",
    press: {
      label: "Free Press Journal",
      url: "https://www.freepressjournal.in/pune/nashik-school-shines-at-state-drama-competition-rama-re-wins-second-place",
    },
  },
  {
    title: "Moon Without Sky",
    image: "/founder/moon-without-sky.webp",
    year: "2017",
    role: "Set Design",
    credit: "Written by Prajakt Deshmukh · Directed by Sachin Shinde",
    highlight: "Zee Gaurav 2017 nomination for set design",
    detail: "Designed the set (नेपथ्य) for this play — work that earned a Zee Gaurav 2017 nomination for set design.",
  },
  {
    title: "Handabhar Chandanya",
    image: "/founder/handabhar-chandanya-v4.webp",
    year: "2017",
    role: "Actor & Set Design",
    credit: "Written by Datta Patil · Directed by Sachin Shinde",
    detail: "Played a role in, and designed the set (नेपथ्य) for, this acclaimed play on drought and water scarcity — staged at Bharat Rang Mahotsav, Delhi. Its script is part of the BA Marathi syllabus at Savitribai Phule Pune University.",
    press: {
      label: "Mahanagar (Marathi)",
      url: "https://www.mymahanagar.com/maharashtra/nashik/handabhar-chandnya-in-ba-syllabus/101520/",
    },
  },
  {
    title: "GOSHTARANG",
    image: "/founder/goshtarang-fellowship.webp",
    video: {
      id: "wOeAg9Rejqw",
      cover: "/founder/goshtarang-2018-19-video-cover.webp",
      title: "QUEST Goshtarang 2019 Felicitation Programme",
    },
    year: "2018–19",
    role: "Theatre Fellow",
    credit: "QUEST's residential theatre fellowship",
    highlight: "One of 5 fellows selected from across Maharashtra",
    detail: "Performed children's literature as theatre in rural and tribal schools across Maharashtra for a year.",
    press: { label: "Goshtarang Alumni", url: "https://goshtarang.in/2021/10/28/2018-2019/" },
  },
  {
    title: "Yuva Kala Gaurav",
    image: "/founder/yuva-kala-gaurav-2021-v3.webp",
    year: "2021",
    role: "Award",
    credit: "Art Beats Foundation, Pune · State-level award",
    highlight: "Yuva Kala Gaurav Puraskar 2021",
    detail: "Honoured with the state-level Yuva Kala Gaurav award for his work in theatre.",
    press: { label: "Goshtarang Alumni", url: "https://goshtarang.in/2021/10/28/2018-2019/" },
  },
  {
    title: "Rama Re (रामा रे) — Watch the Play",
    image: "/founder/rama-re-video-cover.webp",
    video: {
      id: "4_SUKYnEMok",
      cover: "/founder/rama-re-video-cover.webp",
      title: "Rama Re — Marathi Balnatya",
    },
    year: "2026",
    role: "Writer & Director",
    credit: "Marathi children's play (बालनाट्य)",
    detail: "Rama Re is a Marathi children's play, performed live on stage by school students, with live singing and music. Press play to watch it here.",
  },
];

const PRESS = [
  {
    outlet: "Mahanagar (Marathi)",
    title: "'हंडाभर चांदण्या' बीए अभ्यासक्रमात — Savitribai Phule Pune University",
    date: "2019",
    url: "https://www.mymahanagar.com/maharashtra/nashik/handabhar-chandnya-in-ba-syllabus/101520/",
  },
  {
    outlet: "Goshtarang (QUEST) — Alumni",
    title: "Goshtarang Fellows 2018–2019: Urvaraj Gaikwad",
    date: "2018–19",
    url: "https://goshtarang.in/2021/10/28/2018-2019/",
  },
  {
    outlet: "Free Press Journal",
    title: "Nashik School Shines At State Drama Competition; 'Rama Re' Wins Second Place",
    date: "Feb 2026",
    url: "https://www.freepressjournal.in/pune/nashik-school-shines-at-state-drama-competition-rama-re-wins-second-place",
  },
  {
    outlet: "Abhijeet Bharat (Marathi)",
    title: "भीषण वास्तवावर भाष्य करणारे 'हंडाभर चांदण्या' आणि 'तो राजहंस एक'",
    date: "Aug 2023",
    url: "https://marathi.abhijeetbharat.com/Encyc/2023/8/1/handabhar-chandane-and-to-rajahans-ek-one-acts-commenting-on-gruesome-reality.html",
  },
];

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
    year: "2017",
    text: "Nominated for Zee Gaurav 2017 for set design (नेपथ्य) of Moon Without Sky (dir. Sachin Shinde).",
  },
  {
    year: "2018–19",
    text: "Selected as one of five GOSHTARANG theatre fellows from across Maharashtra.",
  },
  {
    year: "2021",
    text: "Received the state-level Yuva Kala Gaurav award from Art Beats Foundation, Pune.",
  },
  {
    year: "2026",
    text: "Won 2nd Prize for Direction for Rama Re at the 22nd Maharashtra State Children's Drama Competition.",
  },
  {
    year: "2026",
    text: "Directed the nukkad natak Main Thik Hu…, selected in the top 20 from across India at RANGMANCHAM, DPS Gandhinagar (29 Aug).",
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
              childhood, he brings 12+ years of theatre experience to his work.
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
              In 2017, he was nominated for Zee Gaurav for the set design of Moon Without Sky. In 2018–19, he was
              one of five young theatre artists selected from across Maharashtra for the GOSHTARANG
              residential theatre fellowship, and in 2021 he received the Yuva Kala Gaurav award.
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
                <li key={step.text} className="relative">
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

      {/* Recognition */}
      <section id="work" className="scroll-mt-20 bg-[#1F2340] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#E8A33D]">
              On Stage &amp; Recognition
            </p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Productions &amp; My Role
            </h2>
          </AnimatedSection>
          <div className="space-y-10">
            {PRODUCTIONS.map((item, i) => (
              <AnimatedSection key={item.title} delay={0.05}>
                <article
                  className={`grid items-center gap-8 overflow-hidden rounded-3xl border border-[#C9A24B]/25 bg-white/5 p-5 sm:p-7 md:grid-cols-2 ${
                    i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className={`relative w-full overflow-hidden rounded-2xl bg-[#2E3560] ${item.video ? "aspect-video" : "aspect-[4/3]"}`}>
                    {item.video ? (
                      <YouTubeFacade videoId={item.video.id} cover={item.video.cover} title={item.video.title} />
                    ) : item.image ? (
                      <Image
                        src={item.image}
                        alt={`${item.title} — ${item.role}, RG Urvaraj Gaikwad`}
                        fill
                        sizes="(min-width: 768px) 45vw, 90vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2 border-2 border-dashed border-[#C9A24B]/40 text-center">
                        <ImageIcon className="h-10 w-10 text-[#C9A24B]/60" />
                        <p className="font-display text-2xl font-bold text-white/80">{item.title}</p>
                        <p className="text-xs uppercase tracking-widest text-white/40">Poster / photo here</p>
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-[#E8A33D] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1F2340]">
                        {item.role}
                      </span>
                      <span className="font-display text-lg font-bold text-[#C9A24B]">{item.year}</span>
                    </div>
                    <h3 className="mb-1 font-display text-3xl font-bold text-white">{item.title}</h3>
                    <p className="mb-4 font-semibold text-[#F4C5A0]">{item.credit}</p>
                    {item.highlight && (
                      <p className="mb-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-sm font-bold text-[#E8A33D]">
                        <Award className="h-4 w-4" />
                        {item.highlight}
                      </p>
                    )}
                    <p className="mb-5 leading-relaxed text-white/75">
                      {item.detail}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm font-semibold">
                      {item.link && (
                        <Link href={item.link} className="inline-flex items-center gap-1.5 text-[#E8A33D] hover:underline">
                          See photos <ArrowRight className="h-4 w-4" />
                        </Link>
                      )}
                      {item.press && (
                        <a
                          href={item.press.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#E8A33D] hover:underline"
                        >
                          Read in {item.press.label} <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-16">
            <h3 className="mb-6 text-center text-sm font-bold uppercase tracking-widest text-[#E8A33D]">
              In the Press
            </h3>
            <ul className="mx-auto grid max-w-4xl gap-4">
              {PRESS.map((p) => (
                <li key={p.url}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 px-6 py-4 transition hover:border-[#E8A33D]/50"
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#C9A24B]">
                        {p.outlet} · {p.date}
                      </p>
                      <p className="font-semibold text-white">{p.title}</p>
                    </div>
                    <ExternalLink className="h-5 w-5 shrink-0 text-white/50 transition group-hover:text-[#E8A33D]" />
                  </a>
                </li>
              ))}
            </ul>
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
