export const films = [
  {
    slug: "workprint",
    title: "Workprint",
    description: "An airfield, a guitar and a band on the road. Three projects set to Preston Wimberly’s studio demo.",
    source: "/video/workprint.mp4",
    poster: "/images/workprint.webp",
    width: 1600,
    height: 800,
    duration: "PT32S",
    time: "00:32",
  },
  {
    slug: "passing",
    title: "Passing",
    description: "A woman waits in a Terlingua motel room with her bag packed. A short film with an original score by Preston Wimberly.",
    source: "/video/passing.mp4?v=9321ebeb",
    poster: "/images/passing.jpg",
    width: 1440,
    height: 648,
    duration: "PT1M",
    time: "01:00",
  },
];

// Each cue gets a static player with a native media fragment. Only the
// full film belongs in the sitemap.
export const workprintChapters = [
  { slug: "texas-aviation-partners", at: 4, frame: "/images/workprint-1.webp", path: "/films/workprint/airfield/" },
  { slug: "wimberly-guitars", at: 12, frame: "/images/workprint-2.webp", path: "/films/workprint/object/" },
  { slug: "wild-feathers", at: 20, frame: "/images/workprint-3.webp", path: "/films/workprint/road/" },
];
