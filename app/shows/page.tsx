import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, GraduationCap, MapPin, PlayCircle, Ticket, Users } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { ShowGallery } from "@/components/sections/ShowGallery";
import { YouTubeFacade } from "@/components/media/YouTubeFacade";
import { SHOWS, type Show } from "@/lib/shows";

const URL = "https://www.dramawale.com/shows";
const OG = "https://www.dramawale.com/shows/mahabharat-s2-45.webp";

export const metadata: Metadata = {
  title: "Our Shows — Mahabharat & Rise Of Maratha",
  description:
    "Performance record of The Dramawale's stage productions Mahabharat (29 Nov 2026) and Rise Of Maratha (28 Nov 2026) at Delhi Public School, Nashik — Naadrup & Katha Festival. Written and directed by RG Urvaraj Gaikwad.",
  alternates: { canonical: URL },
  keywords: [
    "Dramawale shows",
    "Mahabharat stage play",
    "Rise Of Maratha play",
    "Shivaji Maharaj drama",
    "school drama production",
    "children theatre Nashik",
    "Delhi Public School Nashik",
    "Naadrup & Katha Festival",
  ],
  openGraph: {
    title: "Our Shows — Mahabharat & Rise Of Maratha",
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


const sortedShows = [...SHOWS].sort((a, b) => a.record.startDate.localeCompare(b.record.startDate));

function eventSchema(show: Show) {
  const r = show.record;
  return {
    "@context": "https://schema.org",
    "@type": "TheaterEvent",
    name: `${show.title} — ${r.event}`,
    description: show.description,
    startDate: r.startDate,
    duration: r.durationISO,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: r.venue,
      address: { "@type": "PostalAddress", addressLocality: "Nashik", addressRegion: "Maharashtra", addressCountry: "IN" },
    },
    organizer: { "@type": "Organization", name: r.organiser },
    performer: { "@type": "PerformingGroup", name: `Students of ${r.organiser} (${r.grades})` },
    director: { "@id": "https://www.dramawale.com/founder#person" },
    author: { "@id": "https://www.dramawale.com/founder#person" },
    producer: { "@type": "Organization", name: "The Dramawale Centre For Performing Arts and Culture", url: "https://www.dramawale.com" },
    sponsor: { "@type": "Organization", name: "The Dramawale Centre For Performing Arts and Culture", url: "https://www.dramawale.com" },
    image: show.photos.slice(0, 3).map((ph) => `https://www.dramawale.com${ph.src}`),
    ...(r.videoId ? { recordedIn: { "@type": "VideoObject", name: `${show.title} — full performance`, embedUrl: `https://www.youtube.com/embed/${r.videoId}`, uploadDate: r.startDate.slice(0, 10), thumbnailUrl: `https://i.ytimg.com/vi/${r.videoId}/hqdefault.jpg`, description: `Full recording of ${show.title} at ${r.event}, ${r.organiser}.` } } : {}),
  };
}

function RecordRow({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex gap-3 border-b border-[#C9A24B]/20 py-3 last:border-0">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A24B]" />
      <div>
        <dt className="text-xs font-bold uppercase tracking-wider text-[#7A1F2B]/70">{label}</dt>
        <dd className="font-semibold text-[#1F2340]">{value}</dd>
      </div>
    </div>
  );
}

export default function ShowsPage() {
  return (
    <>
      {SHOWS.map((show) => (
        <script
          key={show.slug}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema(show)) }}
        />
      ))}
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
              Full-length stage productions written and directed by RG Urvaraj Gaikwad and
              performed by school students, with a dated record of every performance.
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
              <a
                href="#rama-re"
                className="rounded-full border border-[#C9A24B]/60 px-5 py-2 text-sm font-semibold text-[#FBF6EE] transition-colors hover:bg-[#C9A24B] hover:text-[#1F2340]"
              >
                Rama Re
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Performance record summary */}
      <section className="bg-[#1F2340] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#E8A33D]">Official record</p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Performance Record</h2>
          </AnimatedSection>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-white/10 text-xs uppercase tracking-wider text-[#E8A33D]">
                <tr>
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Production</th>
                  <th className="px-5 py-4">Date &amp; time</th>
                  <th className="px-5 py-4">Venue</th>
                  <th className="px-5 py-4">Event</th>
                  <th className="px-5 py-4">Students</th>
                  <th className="px-5 py-4">Audience</th>
                  <th className="px-5 py-4">Duration</th>
                </tr>
              </thead>
              <tbody className="text-white/85">
                {sortedShows.map((show, i) => (
                  <tr key={show.slug} className="border-t border-white/10">
                    <td className="px-5 py-4 font-bold text-[#C9A24B]">{i + 1}</td>
                    <td className="px-5 py-4">
                      <a href={`#${show.slug}`} className="font-display text-lg font-bold text-white hover:text-[#E8A33D]">
                        {show.title}
                      </a>
                    </td>
                    <td className="px-5 py-4">
                      {show.record.dateLabel}
                      <br />
                      <span className="text-white/55">{show.record.timeLabel}</span>
                    </td>
                    <td className="px-5 py-4">
                      {show.record.venue}
                      <br />
                      <span className="text-white/55">{show.record.city}</span>
                    </td>
                    <td className="px-5 py-4">{show.record.event}</td>
                    <td className="px-5 py-4">
                      {show.record.students}
                      <br />
                      <span className="text-white/55">{show.record.grades}</span>
                    </td>
                    <td className="px-5 py-4">{show.record.audience}</td>
                    <td className="px-5 py-4">{show.record.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-white/50">
            Written &amp; directed by RG Urvaraj Gaikwad · Production support: The Dramawale Centre For Performing Arts and Culture · Organised by
            Delhi Public School, Nashik.
          </p>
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
            <div className="mb-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
              <AnimatedSection>
                <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#E8A33D]">
                  {show.tagline}
                </p>
                <h2 className="mb-4 font-display text-4xl font-bold text-[#7A1F2B] sm:text-5xl">
                  {show.title}
                </h2>
                <p className="mb-6 text-lg leading-relaxed text-[#4A4A4A]">{show.description}</p>
                <p className="mb-6 text-[#4A4A4A]">
                  <span className="font-bold text-[#1F2340]">Written &amp; directed by:</span> RG Urvaraj Gaikwad
                  (The Dramawale)
                  <br />
                  <span className="font-bold text-[#1F2340]">Production support:</span> The Dramawale Centre For Performing Arts and Culture
                  <br />
                  <span className="font-bold text-[#1F2340]">Preparation:</span> {show.record.preparation}
                  {show.record.chiefGuests && (
                    <>
                      <br />
                      <span className="font-bold text-[#1F2340]">Chief guests:</span>{" "}
                      {show.record.chiefGuests.join(", ")}
                    </>
                  )}
                </p>
                {show.record.videoId && (
                  <div className="overflow-hidden rounded-2xl bg-black shadow-lg">
                    <div className="relative aspect-video">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${show.record.videoId}`}
                        title={`${show.title} — full performance video`}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full"
                      />
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${show.record.videoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-[#1F2340] px-4 py-3 text-sm font-semibold text-[#E8A33D] hover:underline"
                    >
                      <PlayCircle className="h-4 w-4" /> Watch the full performance on YouTube
                    </a>
                  </div>
                )}
              </AnimatedSection>
              <AnimatedSection delay={0.1}>
                <div className="rounded-2xl border-2 border-[#C9A24B]/40 bg-white p-6 shadow-sm">
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#E8A33D]">
                    Performance record
                  </p>
                  <dl>
                    <RecordRow icon={CalendarDays} label="Date & time" value={`${show.record.dateLabel}, ${show.record.timeLabel}`} />
                    <RecordRow icon={MapPin} label="Venue" value={`${show.record.venue}, ${show.record.city}`} />
                    <RecordRow icon={Ticket} label="Event" value={show.record.event} />
                    <RecordRow icon={GraduationCap} label="Organised by" value={show.record.organiser} />
                    <RecordRow icon={Ticket} label="Production support" value="The Dramawale Centre For Performing Arts and Culture" />
                    <RecordRow icon={Users} label="Performed by" value={`${show.record.students} · ${show.record.grades}`} />
                    <RecordRow icon={Users} label="Audience" value={show.record.audience} />
                    <RecordRow icon={Clock} label="Duration" value={show.record.duration} />
                  </dl>
                </div>
              </AnimatedSection>
            </div>
            <ShowGallery photos={show.photos} title={show.title} />
          </div>
        </section>
      ))}

      {/* Rama Re — video only */}
      <section id="rama-re" className="scroll-mt-20 bg-[#FBF6EE] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#E8A33D]">
              Marathi Children&apos;s Play
            </p>
            <h2 className="mb-4 font-display text-4xl font-bold text-[#7A1F2B] sm:text-5xl">
              Rama Re <span lang="mr">(रामा रे)</span>
            </h2>
            <p lang="mr" className="mb-2 text-lg leading-relaxed text-[#4A4A4A]">
              लहान मुलांनी रंगमंचावर थेट सादर केलेले मराठी बालनाट्य.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-[#4A4A4A]">
              A Marathi children&apos;s play (balnatya), performed live on stage.
            </p>
            <div className="overflow-hidden rounded-2xl bg-black shadow-lg">
              <div className="relative aspect-video">
                <YouTubeFacade
                  videoId="4_SUKYnEMok"
                  cover="/shows/rama-re-video-cover.webp"
                  title="Rama Re — Marathi Balnatya"
                />
              </div>
              <a
                href="https://www.youtube.com/watch?v=4_SUKYnEMok"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#1F2340] px-4 py-3 text-sm font-semibold text-[#E8A33D] hover:underline"
              >
                <PlayCircle className="h-4 w-4" /> Watch on YouTube
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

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
