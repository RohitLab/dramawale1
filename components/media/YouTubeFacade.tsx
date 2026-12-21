"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

/** Shows a cover photo with a play button; loads the YouTube player only when clicked. */
export function YouTubeFacade({
  videoId,
  cover,
  title,
}: {
  videoId: string;
  cover: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group absolute inset-0 h-full w-full cursor-pointer"
      aria-label={`Play video: ${title}`}
    >
      <Image src={cover} alt={title} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#E8A33D] shadow-xl transition-transform group-hover:scale-110">
        <Play className="ml-1 h-7 w-7 fill-[#1F2340] text-[#1F2340]" />
      </span>
      <span className="absolute bottom-3 left-4 text-left text-sm font-semibold text-white drop-shadow">
        ▶ Watch: {title}
      </span>
    </button>
  );
}
