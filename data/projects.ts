import { projectSlugs } from "@/data/project-order.mjs";

export type ProjectArtifact = { src: string; alt: string; caption: string; credit?: string; format: "landscape" | "portrait"; aspect?: string; crop?: { left: number; top: number; width: number; height: number } };
export type Project = {
  slug: string; chapterNumber: string; chapter: string; title: string; navTitle?: string;
  metaTitle: string; kicker: string; headline: string; homepagePremise?: string;
  cardSummary: string; summary: string;
  image: string; imageAlt: string; imageCaption: string; imageCredit?: string;
  imageFit?: "cover" | "contain"; imagePosition?: string; imageAspect?: string;
  homepageImage?: string; homepageImageAlt?: string; homepageImageCaption?: string;
  homepageImageCredit?: string; homepageImageFit?: "cover" | "contain";
  homepageImageAspect?: string;
  homepageProof?: string;
  role: string; caseRole?: string; scope: string; year: string; place: string; engagementType: string;
  status: string; ownership: string; collaboration: string;
  collaborationExample?: { request: string; response: string; href: string; label: string };
  liveUrl?: string; liveLabel?: string;
  decisionTitle: string; decision: string[]; artifactTitle: string; artifactIntro: string;
  recording?: { href: string; label: string };
  outcomeTitle: string; outcome: string[]; artifacts: ProjectArtifact[];
  leadArtifacts?: ProjectArtifact[];
  mobileLeadArtifact?: string;
  leadArtifactSource?: { href: string; label: string };
  detailArtifact?: ProjectArtifact;
  printAd?: { title: string; artifact: ProjectArtifact; transcript: string[]; programPhotos: ProjectArtifact[] };
  filmComparison?: { title: string; direction: string; frames: [ProjectArtifact, ProjectArtifact] };
  theme: "archive" | "field" | "workshop" | "studio";
  motionStudy?: { src: string; poster: string; description: string };
  verificationNotes?: string[];
};

const projectRecords: Project[] = [
  {
    "slug": "texas-aviation-partners",
    "chapterNumber": "01",
    "chapter": "The Airfield",
    "title": "Texas Aviation Partners",
    "metaTitle": "Texas Aviation Partners Creative Direction",
    "kicker": "Creative direction · Brand strategy · Editorial",
    "headline": "What does it take to run an airport?",
    "homepagePremise": "TAP’s old homepage talked about managing and developing airports. I wanted cities to know they could call us for advice, too.",
    "cardSummary": "Positioning, original photography, writing, and the live website for Texas Aviation Partners.",
    "summary": "A city could already have an airport manager and still need advice on a project. That service was easy to miss on TAP’s old homepage.",
    "image": "/images/tap-hay-windsock.jpg",
    "imageAlt": "A round hay bale in a grassy field with an orange windsock behind it.",
    "imageCaption": "A windsock above the hay bales.",
    "imageCredit": "Photograph by Preston Wimberly",
    "imageFit": "cover",
    "imagePosition": "center 46%",
    "homepageImage": "/images/tap-site-2026-12.jpg",
    "homepageImageAlt": "The San Marcos control tower beside the TAP headline “Airport management, development, and advice.”",
    "homepageImageCaption": "All three services now appear in the headline.",
    "homepageImageCredit": "Live website capture · December 2026",
    "homepageImageFit": "cover",
    "homepageImageAspect": "8 / 5",
    "homepageProof": "The City of San Marcos featured the redesign in its October 2, 2026 City Manager’s Weekly Report.",
    "role": "Creative Director / Brand Strategy",
    "caseRole": "Led the website redesign and launch",
    "scope": "Brand strategy, writing and photography direction",
    "year": "2026",
    "place": "San Marcos, Texas",
    "engagementType": "Client engagement",
    "status": "Live",
    "ownership": "I wrote the service pages and leadership profile, organized the navigation, and led the launch review. Company leadership reviewed and approved the work.",
    "collaboration": "I developed the website independently. Leadership’s feedback shaped the profile below.",
    "collaborationExample": {
      "request": "Leadership wanted more of Jim Wimberly’s Southwest Airlines experience in the 1980s and 1990s, and his understanding of what makes an aviation culture work.",
      "response": "I wrote about what Jim learned at Southwest and how it shapes the work at TAP’s airports.",
      "href": "https://texasaviationpartners.com/about/jim-wimberly/",
      "label": "Read Jim’s profile"
    },
    "liveUrl": "https://texasaviationpartners.com/",
    "liveLabel": "Visit the live TAP website",
    "decisionTitle": "Operate. Develop. Advise.",
    "decision": [
      "I gave each service a verb and put a link to TAP’s operating record below the headline. By December, all three services were in the headline itself."
    ],
    "artifactTitle": "Before / After",
    "artifactIntro": "The earlier homepage, captured in August 2026, appears beside the live September 2026 site.",
    "leadArtifactSource": {
      "href": "https://storymaps.arcgis.com/stories/61b3e40ae8e04c339a7e1d7a9e3ed35d#ref-n-97qaa8",
      "label": "City of San Marcos feature · October 2, 2026"
    },
    "detailArtifact": {
      "src": "/images/tap-site-2026-12.jpg",
      "alt": "TAP’s three services and a link to the operating record beside the control tower at San Marcos Regional Airport.",
      "caption": "“Airport management, development, and advice.”",
      "credit": "Live website capture · December 2026",
      "format": "landscape"
    },
    "outcomeTitle": "Airport owners can now go from a service to TAP’s operating record.",
    "outcome": [
      "I also created Field Notes, where TAP publishes updates from its airports."
    ],
    "leadArtifacts": [
      {
        "src": "/images/tap-site-before.jpg",
        "alt": "The earlier Texas Aviation Partners homepage",
        "caption": "Before. “Better-Managed Airports. Stronger Communities.”",
        "credit": "Public website capture · August 2026",
        "format": "landscape",
        "aspect": "1363 / 852"
      },
      {
        "src": "/images/tap-site-live-2026-09.jpg",
        "alt": "TAP’s September homepage with an airplane above bluebonnets and the headline “The runway is only the beginning.”",
        "caption": "After. “The runway is only the beginning.”",
        "credit": "Live website capture · September 2026",
        "format": "landscape",
        "aspect": "8 / 5",
        "crop": { "left": 0, "top": 0, "width": 1410, "height": 880 }
      }
    ],
    "artifacts": [
      {
        "src": "/images/tap-surveyor.jpg",
        "alt": "A surveyor in a high-visibility vest holds a survey pole on a runway beneath large clouds.",
        "caption": "A surveyor checks the runway.",
        "credit": "Photograph by Preston Wimberly",
        "format": "landscape",
        "aspect": "4 / 3"
      },
      {
        "src": "/images/tap-tractor.jpg",
        "alt": "A green tractor tows runway-maintenance equipment across a runway beneath large clouds.",
        "caption": "Runway maintenance.",
        "credit": "Photograph by Preston Wimberly",
        "format": "landscape",
        "aspect": "3 / 2"
      }
    ],
    "printAd": {
      "title": "Texas Capital Airshow",
      "artifact": {
        "src": "/images/tap-texas-capital-airshow.png",
        "alt": "An airplane flies above a field of bluebonnets at San Marcos Regional Airport. The headline reads “The airport connects us every day.”",
        "caption": "Advertisement by Preston Wimberly for San Marcos Regional Airport, published in the air show’s souvenir program. Select any image to view it full size.",
        "format": "portrait",
        "aspect": "17 / 22"
      },
      "transcript": [
        "ENJOY THE SHOW!",
        "The airport connects us every day.",
        "Here, people learn to fly. Local aviation businesses get to work. And aircraft connect Central Texas to places near and far.",
        "Texas Aviation Partners is proud to manage San Marcos Regional Airport and support the Texas Capital Airshow. To the pilots, crews, volunteers, and neighbors who make this weekend possible, thank you.",
        "GET TO KNOW YOUR AIRPORT",
        "flysanmarcos.com",
        "PROUD SPONSORS OF THE TEXAS CAPITAL AIRSHOW",
        "TEXAS AVIATION PARTNERS",
        "texasaviationpartners.com",
        "SAN MARCOS REGIONAL AIRPORT"
      ],
      "programPhotos": [
        {
          "src": "/images/san-marcos-regional-airport-print-ad.webp",
          "alt": "The open souvenir program showing the bluebonnet advertisement across the full right-hand page",
          "caption": "The ad as it appeared in print",
          "format": "portrait",
          "aspect": "3 / 4"
        },
        {
          "src": "/images/texas-capital-air-show-program-cover.webp",
          "alt": "Texas Capital Air Show souvenir program cover with a jet over the Texas flag",
          "caption": "Souvenir program cover · November 7–8, 2026",
          "format": "portrait",
          "aspect": "3 / 4"
        }
      ]
    },
    "filmComparison": {
      "title": "The 170-acre title card",
      "direction": "In the first cut of a San Marcos Regional Airport film, the acreage was buried in a sentence across the aircraft. On November 17, I sent producer Jeff Goldblatt a reference edit with shorter copy. I asked him to make “170 Acres” the largest type and put the explanation beneath it. His team used that hierarchy in the revised cut.",
      "frames": [
        {
          "src": "/images/tap-land-acquisition-original.jpg",
          "alt": "Two lines of large, centered capitals across an aircraft at sunset read “170 acres of land purchased for airport.”",
          "caption": "Original cut · November 2, 2026 · 0:12",
          "format": "landscape",
          "aspect": "16 / 9"
        },
        {
          "src": "/images/tap-land-acquisition-revised.jpg",
          "alt": "On the same sunset shot, a lower-left title reads “Land acquisition,” then “170 Acres” in large type, then “Purchased for the airport.”",
          "caption": "Revised cut · November 30, 2026 · 0:12",
          "format": "landscape",
          "aspect": "16 / 9"
        }
      ]
    },
    "theme": "field",
    "verificationNotes": [
      "On December 1, 2026, Preston approved publication of both 0:12 frames in the portfolio and its Sites mirror with the November 30 frame labeled “Revised cut.” Final sign-off and public release of the film remain unconfirmed.",
      "The previous copy claimed a 40% increase in website traffic in the first month after launch, attributed to Google Analytics. Confirm the metric, comparison dates, and release measured before restoring this claim; the August 2026 review-build capture does not establish that attribution."
    ]
  },
  {
    "slug": "wild-feathers",
    "chapterNumber": "03",
    "chapter": "The Road",
    "title": "The Wild Feathers",
    "metaTitle": "The Wild Feathers Archive Creative Direction",
    "kicker": "Creative direction · Archive strategy · Editorial",
    "headline": "A band’s history, told from inside.",
    "homepagePremise": "I was a founding guitarist in The Wild Feathers. Years later, I went back through the photographs and tour dates.",
    "cardSummary": "Founding guitarist Preston Wimberly built an independent archive of The Wild Feathers, pairing his stories with tour dates and credited photographs.",
    "summary": "As a founding guitarist in The Wild Feathers, I could write about what happened backstage. Reconstructing the tour took some digging.",
    "image": "/images/wild-feathers-laugh.jpg",
    "imageAlt": "Black-and-white portrait of the five members of The Wild Feathers seated together by a stone wall.",
    "imageCaption": "The Wild Feathers, archival band photograph.",
    "imageFit": "cover",
    "imagePosition": "center 45%",
    "imageAspect": "33 / 14",
    "homepageProof": "I built a searchable public archive and wrote down what I remember from the road.",
    "role": "Creative Director / Writer",
    "scope": "Archive strategy, research, editorial direction, writing",
    "year": "2025–2026",
    "place": "Nashville, Tennessee",
    "engagementType": "Independent editorial archive",
    "status": "Live · Independent archive",
    "ownership": "I designed and built the archive, researched the dates, wrote the stories and kept notes on rights.",
    "collaboration": "I credited the photographs and published accounts, and labeled my own recollections.",
    "liveUrl": "https://thewildfeathersband.com/",
    "liveLabel": "Explore the live archive",
    "decisionTitle": "I was there. I still checked the dates.",
    "decision": [
      "I can tell you what it felt like to stand on Willie Nelson’s stage. For a date or a venue, I wanted a source someone else could check. When I couldn’t settle a question, I left it open."
    ],
    "artifactTitle": "The stories and the source ledger.",
    "artifactIntro": "Seven stories and one supporting road record lead into six chronological chapters.",
    "outcomeTitle": "You can search the band’s early years in one place.",
    "outcome": [
      "The archive held 410 performance records, 209 archive records and 125 source records as of October 5, 2026."
    ],
    "artifacts": [
      {
        "src": "/images/wild-feathers-story-live.png",
        "alt": "The Wild Feathers story index introducing seven flagship stories and six chronological chapters",
        "caption": "The story index and the full chronology.",
        "credit": "Live archive capture · August 2026",
        "format": "landscape",
        "aspect": "36 / 25"
      },
      {
        "src": "/images/wild-feathers-sources-live.png",
        "alt": "Detail of the archive’s source ledger distinguishing documented fact from firsthand memory",
        "caption": "The ledger separates documented facts, memories, inferences and open questions.",
        "credit": "Live archive capture · August 2026 · Select to view the complete ledger capture",
        "format": "landscape",
        "aspect": "36 / 25",
        "crop": { "left": 43, "top": 748, "width": 677, "height": 252 }
      }
    ],
    "theme": "archive",
    "verificationNotes": [
      "The owned domain and portfolio record were cleared September 12, 2026 in docs/launch-checklist.md. Archive releases remain a separate scope; new material and expanded coverage require confirmation."
    ]
  },
  {
    "slug": "wimberly-guitars",
    "chapterNumber": "02",
    "chapter": "The Object",
    "title": "Wimberly Custom Guitars",
    "metaTitle": "Wimberly Custom Guitars Creative Direction",
    "kicker": "Creative direction · Product storytelling · Brand",
    "headline": "Building a guitar brand from the materials up.",
    "homepagePremise": "I named the models, photographed the Jack and designed the website for our guitar workshop in Texas.",
    "cardSummary": "Brand strategy, model naming, product writing, and art direction for a small-run guitar workshop.",
    "summary": "I photographed the Jack and wrote the product pages for players who might never get to visit our workshop.",
    "image": "/images/wimberly-jack-antique-bronze-knobs.jpeg",
    "imageAlt": "The Jack’s walnut body, leather pickguard with a tooled floral pattern, and two antique bronze knobs.",
    "imageCaption": "Walnut, hand-tooled leather, and antique bronze hardware.",
    "imageFit": "cover",
    "imagePosition": "center 52%",
    "homepageProof": "The Jack’s build waitlist is open. The Heirloom is in development.",
    "role": "Founder / Creative Director",
    "scope": "Positioning, product language, art direction, launch",
    "year": "2026",
    "place": "Texas",
    "engagementType": "Founder-led workshop brand",
    "status": "Live · Waitlist",
    "ownership": "I founded the company and led its positioning, model naming, writing, art direction, and website.",
    "collaboration": "Jim Wimberly and I made the product and workshop decisions together. I led the brand and how we presented it.",
    "liveUrl": "https://wimberlycustomguitars.com/",
    "liveLabel": "Visit Wimberly Custom Guitars",
    "decisionTitle": "Get close enough to see the tooling.",
    "decision": [
      "On the Jack, the pickguard is hand-tooled leather. I wanted a player looking at the photograph to see the depth of each cut and the grain of the walnut underneath.",
      "A photograph can’t tell you how a guitar sounds. I recorded “Blue Hour” on the Jack so players could hear it right there on the homepage."
    ],
    "recording": { "href": "https://wimberlycustomguitars.com/#blue-hour", "label": "Hear the Jack on “Blue Hour”" },
    "artifactTitle": "The workshop homepage",
    "mobileLeadArtifact": "/images/wimberly-mobile-2026-12.jpg",
    "artifactIntro": "The website brings the models, materials, build journal, and waitlist into one place.",
    "outcomeTitle": "Players can join The Jack’s build waitlist or register interest in The Heirloom.",
    "outcome": [],
    "artifacts": [
      {
        "src": "/images/wimberly-site-2026-12.jpg",
        "alt": "The Jack on the workshop bench with links to the guitars and build waitlist and a player for Blue Hour.",
        "caption": "The Jack on the bench, with a recording just below it.",
        "credit": "Live website capture · December 2026",
        "format": "landscape"
      },
      {
        "src": "/images/wimberly-mobile-2026-12.jpg",
        "alt": "The workshop homepage on a phone with the build waitlist and Blue Hour player.",
        "caption": "Players can hear the Jack before they join the waitlist.",
        "credit": "Live website capture · December 2026",
        "format": "portrait"
      }
    ],
    "theme": "workshop",
    "motionStudy": {
      "src": "/video/wimberly-material-study-refined.mp4",
      "poster": "/images/wimberly-jack-antique-bronze-knobs.jpeg",
      "description": "A restrained push-in and soft light across the Jack’s walnut, hand-tooled leather, and bronze hardware. AI-generated motion from the still photograph using Higgsfield; not filmed footage. Silent, five seconds."
    }
  },
  {
    "slug": "preston-session-site",
    "chapterNumber": "04",
    "chapter": "The Musician",
    "title": "prestonwimberly.com",
    "navTitle": "Session musician",
    "metaTitle": "prestonwimberly.com Creative Direction",
    "kicker": "Creative direction · Positioning · Music",
    "headline": "The right part, played like it matters.",
    "cardSummary": "Recordings and session information for artists and producers hiring Preston Wimberly on guitar, pedal steel and bass.",
    "summary": "I’ve spent two decades touring, recording in studios and playing on television. A producer with a song in front of them wants to hear what I’d play on it.",
    "image": "/images/preston-session-site-2026-12.jpg",
    "imageAlt": "prestonwimberly.com homepage with a musician playing guitar",
    "imageCaption": "Session homepage · December 2026",
    "role": "Creative Director / Writer",
    "scope": "Positioning, writing and visual direction",
    "year": "2026",
    "place": "San Marcos, Texas · Salt Lake City, Utah",
    "engagementType": "Self-directed practice",
    "status": "Live",
    "ownership": "I designed and built the site, chose the recordings and wrote the copy.",
    "collaboration": "I play guitar, pedal steel and bass for artists and producers.",
    "liveUrl": "https://prestonwimberly.com/",
    "liveLabel": "Listen at prestonwimberly.com",
    "decisionTitle": "Put the recordings before the résumé.",
    "decision": [
      "If you’re looking for a steel player, the part I played on Jamestown Revival’s “Golden Age” will tell you more than a list of bands I’ve been in."
    ],
    "recording": { "href": "https://prestonwimberly.com/#golden-age", "label": "Listen to “Golden Age”" },
    "artifactTitle": "Listen first",
    "mobileLeadArtifact": "/images/preston-session-mobile-2026-12.jpg",
    "artifactIntro": "On either screen, you can go straight to a recording or tell me about your song.",
    "outcomeTitle": "Producers can listen and ask about a session on the same page.",
    "outcome": [],
    "artifacts": [
      {
        "src": "/images/preston-session-site-2026-12.jpg",
        "alt": "Preston onstage beside the controls to play Golden Age and ask about a session.",
        "caption": "“Play ‘Golden Age’” sits beside “Ask about a session.”",
        "credit": "Live website capture · December 2026",
        "format": "landscape"
      },
      {
        "src": "/images/preston-session-mobile-2026-12.jpg",
        "alt": "The mobile homepage offers Golden Age and a session inquiry above the recording credits.",
        "caption": "On a phone, the song comes before the credits.",
        "credit": "Live website capture · December 2026",
        "format": "portrait"
      }
    ],
    "theme": "studio",
    "verificationNotes": [
      "Add verified inquiry or booking evidence only if it becomes available."
    ]
  }
];

export const projects = projectSlugs.map((slug) => {
  const project = projectRecords.find((item) => item.slug === slug);
  if (!project) throw new Error(`Missing portfolio project: ${slug}`);
  return project;
});
export const featuredProjects = projects.filter(project => project.slug !== "preston-session-site");
export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
