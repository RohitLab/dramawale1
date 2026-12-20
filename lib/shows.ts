export interface ShowPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface PerformanceRecord {
  /** ISO date-time with IST offset, used for schema.org Event */
  startDate: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  city: string;
  event: string;
  organiser: string;
  students: string;
  grades: string;
  audience: string;
  duration: string;
  durationISO: string;
  preparation: string;
  chiefGuests?: string[];
  videoId?: string;
}

export interface Show {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  record: PerformanceRecord;
  photos: ShowPhoto[];
}

const p = (file: string, width: number, height: number, alt: string): ShowPhoto => ({
  src: `/shows/${file}.webp`,
  width,
  height,
  alt,
});

export const SHOWS: Show[] = [
  {
    slug: "mahabharat",
    record: {
      startDate: "2026-11-29T17:00:00+05:30",
      dateLabel: "29 November 2026",
      timeLabel: "5:00 PM",
      venue: "DPS Nashik Ground, Delhi Public School",
      city: "Nashik, Maharashtra",
      event: "Naadrup & Katha Festival",
      organiser: "Delhi Public School, Nashik",
      students: "50+ students",
      grades: "Grade 2 and Grades 6–8",
      audience: "Approx. 500",
      duration: "90 minutes",
      durationISO: "PT90M",
      preparation: "Two months of training and rehearsals",
      chiefGuests: ["Gautam Rajgharia", "Shantanu Nandan Herlekar"],
      videoId: "hWt78PGaQ10",
    },
    title: "Mahabharat",
    tagline: "An epic, staged by young actors",
    description:
      "From the royal court of Hastinapur to the battlefield of Kurukshetra, our young actors brought the Mahabharat to life with dialogue, dance, live tabla, stage combat and cinematic LED set design.",
    photos: [
      p("mahabharat-s2-36", 1600, 1066, "Mahabharat stage play by Dramawale: gopis in silhouette before a burning battlefield on the LED screen"),
      p("mahabharat-s2-45", 1600, 900, "Mahabharat stage play by Dramawale: royal court scene with live tabla players on both sides of the stage"),
      p("mahabharat-s1-dsc00213", 1600, 1066, "Mahabharat stage play by Dramawale: Draupadi in tears on the stage floor"),
      p("mahabharat-s1-dsc00261", 1066, 1600, "Mahabharat stage play by Dramawale: Krishna in silhouette through stage smoke and light"),
      p("mahabharat-s2-21", 1600, 1067, "Mahabharat stage play by Dramawale: battle of Kurukshetra in blue light and smoke"),
      p("mahabharat-s2-25", 1600, 1067, "Mahabharat stage play by Dramawale: Bhima and Duryodhana in a mace fight"),
      p("mahabharat-s1-dsc00218", 1600, 1066, "Mahabharat stage play by Dramawale: full stage with dancers under light beams"),
      p("mahabharat-s2-16", 1600, 1066, "Mahabharat stage play by Dramawale: dancers in silhouette through blue smoke"),
      p("mahabharat-s2-33", 1600, 1066, "Mahabharat stage play by Dramawale: Vishwaroop darshan scene"),
      p("mahabharat-s1-dsc00242", 1067, 1600, "Mahabharat stage play by Dramawale: Krishna alone in a spotlight"),
      p("mahabharat-s2-17", 1600, 1066, "Mahabharat stage play by Dramawale: Krishna and gopis dancing under blue light beams"),
      p("mahabharat-s2-20", 1600, 1066, "Mahabharat stage play by Dramawale: Pandava and Kaurava warriors lined up on the battlefield"),
      p("mahabharat-s2-27", 1600, 1066, "Mahabharat stage play by Dramawale: Sheshnag scene in blue light"),
      p("mahabharat-s2-05", 1600, 1066, "Mahabharat stage play by Dramawale: young dancers in a group performance"),
      p("mahabharat-s1-dsc00228", 1600, 1066, "Mahabharat stage play by Dramawale: dancers in red performing together"),
      p("mahabharat-s2-01", 1600, 1066, "Mahabharat stage play by Dramawale: gurukul scene with Dronacharya and young students"),
      p("mahabharat-s2-03", 1600, 1066, "Mahabharat stage play by Dramawale: little performers in a kneeling dance pose"),
      p("mahabharat-s2-28", 1600, 1066, "Mahabharat stage play by Dramawale: gopis in silhouette in blue light"),
      p("mahabharat-s2-38", 1600, 1067, "Mahabharat stage play by Dramawale: Krishna and Sudama backstage after the show"),
      p("mahabharat-s2-39", 1600, 1067, "Mahabharat stage play by Dramawale: families meeting the young actors after the show"),
      p("mahabharat-s2-23", 1600, 1067, "Audience watching the Mahabharat stage play by Dramawale"),
    ],
  },
  {
    slug: "rise-of-maratha",
    record: {
      startDate: "2026-11-28T17:00:00+05:30",
      dateLabel: "28 November 2026",
      timeLabel: "5:00 PM",
      venue: "DPS Nashik Ground, Delhi Public School",
      city: "Nashik, Maharashtra",
      event: "Naadrup & Katha Festival",
      organiser: "Delhi Public School, Nashik",
      students: "50+ students",
      grades: "Grade 1 and Grades 3–5",
      audience: "Approx. 500",
      duration: "90 minutes",
      durationISO: "PT90M",
      preparation: "Two months of training and rehearsals",
    },
    title: "Rise Of Maratha",
    tagline: "The story of Swarajya",
    description:
      "A tribute to Chhatrapati Shivaji Maharaj and the founding of Swarajya, told through court drama, songs of the Mavalas and a grand coronation finale.",
    photos: [
      p("rise-of-maratha-01", 1600, 1066, "Rise Of Maratha stage play by Dramawale: coronation finale with the full cast around the throne"),
      p("rise-of-maratha-05", 1600, 1066, "Rise Of Maratha stage play by Dramawale: royal court scene before a palace backdrop"),
      p("rise-of-maratha-02", 1600, 1066, "Rise Of Maratha stage play by Dramawale: young Mavalas singing on stage"),
      p("rise-of-maratha-04", 1600, 1066, "Rise Of Maratha stage play by Dramawale: a kneeling messenger in the royal court"),
      p("rise-of-maratha-06", 1600, 1066, "Rise Of Maratha stage play by Dramawale: court scene with guards and courtiers"),
      p("rise-of-maratha-07", 1066, 1600, "Rise Of Maratha stage play by Dramawale: a courtier addressing the court"),
      p("rise-of-maratha-08", 1600, 1066, "Rise Of Maratha stage play by Dramawale: young narrators on stage"),
    ],
  },
];
