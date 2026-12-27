import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

// Join the Dramawale volunteer team. The button opens the Google Form
// (responses go to the founder's Google Sheet).

const FORM_OPEN = "https://forms.gle/Rv9QuhgeeNY2i94F8";
const URL = "https://www.dramawale.com/join";

export const metadata: Metadata = {
  title: "Join The Dramawale Team — Theatre Community, Nashik",
  description:
    "Join The Dramawale theatre community in Nashik. Share your skill in acting, music, dance, writing, backstage or media and create theatre with us.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Join The Dramawale Team",
    description: "Share your skill and create theatre with us.",
    url: URL,
    images: [{ url: "https://www.dramawale.com/og-image.jpg", width: 1200, height: 630 }],
  },
};

const POINTS = [
  ["🎭", "On stage or behind it — a place for everyone"],
  ["🤝", "Share your skill with our students and productions"],
  ["🌱", "No experience needed — just passion"],
];

export default function JoinPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1F2340] pb-16 pt-32 text-center">
        <Image src="/shows/mahabharat-s2-33.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1F2340]/60 via-[#1F2340]/80 to-[#1F2340]" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <Image
            src="/logo-centre-900.webp"
            alt="The Dramawale Centre For Performing Arts and Culture"
            width={120}
            height={120}
            className="mx-auto mb-6 h-28 w-28"
          />
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#E8A33D]">Join the Team · Nashik</p>
          <h1 className="mb-5 font-display text-4xl font-bold text-white sm:text-5xl">
            Become a Part of The Dramawale Family
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80">
            Acting, singing, dance, writing, music, makeup, backstage or photography — whatever your skill, come and
            share it with us. Together, let&apos;s create theatre and carry our arts and traditions forward.
          </p>
          <ul className="mx-auto mt-10 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
            {POINTS.map(([icon, text]) => (
              <li
                key={text}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white"
              >
                <span className="text-xl">{icon}</span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Form button */}
      <section className="bg-[#FAF6F0] py-16" aria-label="Join form">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="mb-3 font-display text-2xl font-bold text-[#1F2340] sm:text-3xl">Ready to Join?</h2>
          <p className="mb-8 text-[#4A4A4A]">
            Click the button below and fill in a short form. It takes about 3 minutes, and we will contact you on call
            or WhatsApp.
          </p>
          <a
            href={FORM_OPEN}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-[#7C1D2F] px-9 py-4 text-lg font-bold text-white shadow-[0_10px_30px_rgba(124,29,47,0.35)] transition hover:-translate-y-0.5 hover:bg-[#6A1827]"
          >
            🎭 Fill the Joining Form
            <ExternalLink className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <p className="mt-4 text-sm text-[#4A4A4A]/80">The form opens in a new tab.</p>
        </div>
      </section>
    </>
  );
}
