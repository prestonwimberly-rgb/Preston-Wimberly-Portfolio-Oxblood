import type { Project } from "@/data/projects";
import type { films } from "@/data/films.mjs";
import { absoluteUrl, siteConfig } from "@/lib/site";

const personId = `${siteConfig.origin}/#person`;
const websiteId = `${siteConfig.origin}/#website`;
const profilePageId = `${siteConfig.origin}/#profile-page`;

function personNode() {
  return {
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    email: siteConfig.email,
    jobTitle: "Creative Director and Producer",
    description: siteConfig.description,
    knowsAbout: [
      "Creative direction",
      "Creative production",
      "Brand strategy",
      "Communications",
      "Editorial direction",
      "Writing",
      "Photography",
      "Web design",
    ],
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: absoluteUrl("/"),
    name: siteConfig.title,
    description: siteConfig.description,
    inLanguage: "en-US",
    publisher: { "@id": personId },
  };
}

function projectUrl(project: Project) {
  return absoluteUrl(`/work/${project.slug}/`);
}

function creativeWorkNode(project: Project) {
  const url = projectUrl(project);
  return {
    "@type": "CreativeWork",
    "@id": `${url}#creative-work`,
    url,
    name: project.title,
    headline: project.headline,
    description: project.cardSummary,
    creator: { "@id": personId },
    isPartOf: { "@id": websiteId },
    mainEntityOfPage: { "@id": `${url}#web-page` },
    image: absoluteUrl(`/social/${project.slug}.jpg`),
    genre: project.kicker.split(" · "),
    keywords: project.scope,
    spatialCoverage: {
      "@type": "Place",
      name: project.place,
    },
    ...(project.year.match(/^\d{4}$/) ? { dateCreated: project.year } : {}),
    ...(project.liveUrl && project.liveLabel
      ? {
          workExample: {
            "@type": "WebSite",
            name: project.liveLabel,
            url: project.liveUrl,
          },
        }
      : {}),
  };
}

function webPageNode(project: Project) {
  const url = projectUrl(project);
  return {
    "@type": "WebPage",
    "@id": `${url}#web-page`,
    url,
    name: project.metaTitle,
    description: project.cardSummary,
    isPartOf: { "@id": websiteId },
    about: { "@id": `${url}#creative-work` },
    inLanguage: "en-US",
  };
}

export function homeStructuredData(projects: Project[]) {
  const selectedWork = projects.map(creativeWorkNode);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...personNode(),
        subjectOf: selectedWork.map((work) => ({ "@id": work["@id"] })),
      },
      websiteNode(),
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: absoluteUrl("/"),
        name: siteConfig.title,
        description: siteConfig.description,
        mainEntity: { "@id": personId },
        isPartOf: { "@id": websiteId },
        hasPart: selectedWork.map((work) => ({ "@id": work["@id"] })),
        inLanguage: "en-US",
      },
      ...selectedWork,
    ],
  };
}

export function projectStructuredData(project: Project) {
  return {
    "@context": "https://schema.org",
    "@graph": [personNode(), websiteNode(), webPageNode(project), creativeWorkNode(project)],
  };
}

export function filmStructuredData(film: (typeof films)[number]) {
  const url = absoluteUrl(`/films/${film.slug}/`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(),
      websiteNode(),
      {
        "@type": "VideoObject",
        "@id": `${url}#film`,
        url,
        name: film.title,
        description: film.description,
        duration: film.duration,
        thumbnailUrl: absoluteUrl(film.poster),
        contentUrl: absoluteUrl(film.source),
        isPartOf: { "@id": websiteId },
      },
    ],
  };
}

export function essayStructuredData(essay: {
  title: string;
  description: string;
  path: string;
  image: string;
}) {
  const url = absoluteUrl(essay.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(),
      websiteNode(),
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        headline: essay.title,
        description: essay.description,
        image: absoluteUrl(essay.image),
        author: { "@id": personId },
        isPartOf: { "@id": websiteId },
        genre: "Personal essay",
        inLanguage: "en-US",
      },
    ],
  };
}
