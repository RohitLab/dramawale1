import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { PillarsSection } from "@/components/sections/PillarsSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { ShowsTeaser } from "@/components/sections/ShowsTeaser";
import { CtaBand } from "@/components/sections/CtaBand";
import { StudentVoice } from "@/components/sections/StudentVoice";
import { JoinFormCta } from "@/components/sections/JoinFormCta";

const BASE_URL = "https://www.dramawale.com";

export const metadata: Metadata = {
  title: { absolute: "The Dramawale Centre For Performing Arts and Culture | Theatre & Acting, Nashik" },
  description:
    "The Dramawale Centre For Performing Arts and Culture, Nashik: acting courses, theatre workshops, school drama productions and storytelling programmes. Founded by RG Urvaraj Gaikwad.",
  keywords: [
    "dramawale",
    "drama wale",
    "Dramawale",
    "dramawale.com",
    "The Dramawale Centre For Performing Arts and Culture",
    "drama education India",
    "theatre education platform",
  ],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "The Dramawale Centre For Performing Arts and Culture",
    description: "The Dramawale Centre For Performing Arts and Culture, Nashik: acting courses, theatre workshops, school drama productions and storytelling programmes. Founded by RG Urvaraj Gaikwad.",
    url: BASE_URL,
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "The Dramawale Centre For Performing Arts and Culture — logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        alt: "The Dramawale Centre For Performing Arts and Culture — logo",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <PillarsSection />
      <ShowsTeaser />
      <StudentVoice />
      <JoinFormCta />
      <MissionSection />
      <CtaBand />
    </>
  );
}
