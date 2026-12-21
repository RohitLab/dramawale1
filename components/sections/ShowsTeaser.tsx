import Image from "next/image";
import Link from "next/link";
import { SeeOurWorkButton } from "@/components/sections/SeeOurWorkButton";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";

const TEASER = [
  {
    src: "/shows/mahabharat-s2-45.webp",
    alt: "Mahabharat stage play by Dramawale: royal court scene with live tabla",
    label: "Mahabharat",
    href: "/shows#mahabharat",
  },
  {
    src: "/shows/rise-of-maratha-01.webp",
    alt: "Rise Of Maratha stage play by Dramawale: coronation finale",
    label: "Rise Of Maratha",
    href: "/shows#rise-of-maratha",
  },
  {
    src: "/shows/mahabharat-s2-21.webp",
    alt: "Mahabharat stage play by Dramawale: battle scene in blue light and smoke",
    label: "Mahabharat",
    href: "/shows#mahabharat",
  },
  {
    src: "/shows/rise-of-maratha-02.webp",
    alt: "Rise Of Maratha stage play by Dramawale: young Mavalas singing on stage",
    label: "Rise Of Maratha",
    href: "/shows#rise-of-maratha",
  },
];

export function ShowsTeaser() {
  return (
    <section className="bg-[#1F2340] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SeeOurWorkButton />
        </div>
        <AnimatedSection className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#E8A33D]">
              From Our Stage
            </p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Mahabharat &amp; Rise Of Maratha
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Our latest productions, performed by young actors trained by Dramawale.
            </p>
          </div>
          <Button asChild variant="white-outline">
            <Link href="/shows" className="group">
              See All Photos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </AnimatedSection>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {TEASER.map((item) => (
            <Link
              key={item.src}
              href={item.href}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute bottom-4 left-4 font-display text-lg text-white">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
