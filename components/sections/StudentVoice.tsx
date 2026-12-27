import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";

/**
 * Student feedback shown on the homepage.
 * The student is a minor: name shown with her family's permission, with her own words and the role she
 * played. Add an entry only with the student's (and, for
 * minors, a parent's) permission.
 */
export function StudentVoice() {
  return (
    <section className="relative overflow-hidden bg-[#1F2340] py-24">
      <Image
        src="/shows/mahabharat-s2-33.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-15"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1F2340]/70 via-[#1F2340]/85 to-[#1F2340]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-center text-sm font-bold uppercase tracking-widest text-[#E8A33D]">
          In Our Students&apos; Words
        </p>
        <h2 className="mb-12 text-center font-display text-3xl font-bold text-white sm:text-4xl">
          From a Trembling Mic to Shri Krishna
        </h2>

        <figure className="grid items-center gap-10 lg:grid-cols-[380px_1fr]">
          {/* Collage: on stage as Shri Krishna + Sanuja today */}
          <div className="relative mx-auto h-[460px] w-full max-w-[360px] sm:h-[520px] lg:max-w-none">
            <div className="absolute left-0 top-0 h-[88%] w-[74%] -rotate-[5deg] overflow-hidden rounded-2xl border-4 border-[#E8A33D] shadow-2xl">
              <Image
                src="/students/sanuja-kulkarni-krishna-v2.webp"
                alt="Sanuja Kulkarni in costume as Shri Krishna, Mahabharat 2026"
                fill
                sizes="(min-width: 1024px) 240px, 60vw"
                className="object-cover object-[50%_25%]"
              />
              <span className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 to-transparent px-3 pb-8 pt-2.5 text-xs font-bold uppercase tracking-wider text-[#F4D9A6]">
                As Shri Krishna · Mahabharat
              </span>
            </div>
            <div className="absolute bottom-0 right-0 h-[48%] w-[44%] rotate-[4deg] overflow-hidden rounded-2xl border-4 border-white shadow-2xl">
              <Image
                src="/students/sanuja-kulkarni.webp"
                alt="Sanuja Kulkarni, student of The Dramawale"
                fill
                sizes="(min-width: 1024px) 200px, 50vw"
                className="object-cover object-top"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-2 pt-8 text-xs font-bold uppercase tracking-wider text-white">
                Sanuja · Today
              </span>
            </div>
          </div>

        <div className="relative rounded-3xl border border-[#E8A33D]/30 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-sm sm:p-12">
          <Quote className="absolute -top-6 left-8 h-12 w-12 rounded-full bg-[#E8A33D] p-2.5 text-[#1F2340]" />

          <blockquote className="space-y-5 text-lg leading-relaxed text-white/85 sm:text-xl">
            <p>
              I am a 14-year-old proud student of The DRAMAWALE Centre for Performing Arts and Culture, having
              been associated with the institute for the past three years and learning under our amazing Urvaraj
              Sir!
            </p>
            <p>
              DRAMAWALE has given me so much and helped me build confidence beyond what I had ever imagined.{" "}
              <span className="font-display font-bold text-[#F4D9A6]">
                The girl whose hands once trembled while holding a microphone is now playing the lead role in the
                entire Mahabharata production!
              </span>
            </p>
            <p>
              This journey has been truly wholesome and transformative. It has brought about a remarkable change in
              my personality and the way I express myself. Today, DRAMAWALE has become an integral part of my
              overall education, and I know there is so much more waiting ahead!
            </p>
            <p>Thank you, Urvaraj Sir, and THE DRAMAWALE for everything!</p>
          </blockquote>

          <figcaption className="mt-8 border-t border-white/10 pt-6">
            <span className="block font-display text-xl font-bold text-white">Sanuja Kulkarni, age 14</span>
            <span className="block text-sm text-[#F4D9A6]/80">Shri Krishna (lead role) · Mahabharat, 2026</span>
          </figcaption>
        </div>
        </figure>

        <div className="mt-14 text-center">
          <p className="mb-4 text-lg text-white/80">Want to be a part of this journey?</p>
          <Link
            href="/join"
            className="inline-flex items-center gap-2 rounded-full bg-[#E8A33D] px-8 py-3.5 font-bold text-[#1F2340] shadow-[0_10px_30px_rgba(232,163,61,0.35)] transition hover:-translate-y-0.5 hover:brightness-105"
          >
            🎭 Join The Dramawale Family →
          </Link>
        </div>
      </div>
    </section>
  );
}
