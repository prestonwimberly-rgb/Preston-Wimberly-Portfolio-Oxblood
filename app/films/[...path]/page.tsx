import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { films, workprintChapters } from "@/data/films.mjs";
import { getProject } from "@/data/projects";
import { siteConfig } from "@/lib/site";
import { filmStructuredData } from "@/lib/structured-data";
import "./film.css";

type FilmPageProps = { params: Promise<{ path: string[] }> };

export function generateStaticParams() {
  return [
    ...films.map(({ slug }) => ({ path: [slug] })),
    ...workprintChapters.map(({ path }) => ({ path: path.split("/").slice(2, -1) })),
  ];
}

function getScreening(path: string[]) {
  const film = films.find(({ slug }) => slug === path[0]);
  const cue = workprintChapters.find((chapter) => chapter.path === `/films/${path.join("/")}/`);
  if (!film || (path.length > 1 && !cue)) notFound();
  return { film, cue };
}

export async function generateMetadata({ params }: FilmPageProps): Promise<Metadata> {
  const { film } = getScreening((await params).path);
  const title = `${film.title} | ${siteConfig.name}`;
  const url = `/films/${film.slug}/`;
  const image = `/social/${film.slug}.jpg`;
  return {
    title: film.title,
    description: film.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: film.description,
      type: "video.other",
      url,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: film.title }],
    },
    twitter: { card: "summary_large_image", title, description: film.description, images: [image] },
  };
}

function WorkprintIndex({ start }: { start?: number }) {
  return (
    <nav className="screening-index" aria-label="Workprint chapters and case studies">
      {workprintChapters.map(({ slug, path, at }) => {
        const project = getProject(slug);
        if (!project) throw new Error(`Missing Workprint project: ${slug}`);
        return (
          <div key={slug}>
            <Link href={path} aria-current={start === at ? "page" : undefined}>
              <span>00:{String(at).padStart(2, "0")}</span> {project.chapter}
            </Link>
            <Link href={`/work/${slug}/`}>{project.title} <span aria-hidden="true">→</span></Link>
          </div>
        );
      })}
    </nav>
  );
}

export default async function FilmPage({ params }: FilmPageProps) {
  const { film, cue } = getScreening((await params).path);
  const reel = film.slug === "workprint";
  return (
    <>
      <StructuredData data={filmStructuredData(film)} />
      <SiteHeader skipHref="#film" />
      <main className="screening" id="film">
        <header>
          <h1>{film.title}</h1>
          <p className="project-kicker">
            {reel ? "Portfolio film" : "Short film"} <time className="project-year" dateTime={film.duration}>{film.time}</time>
          </p>
        </header>
        <video
          controls
          playsInline
          preload={cue ? "metadata" : "none"}
          width={film.width}
          height={film.height}
          poster={cue?.frame ?? film.poster}
          aria-label={film.title}
          src={cue ? `${film.source}#t=${cue.at}` : film.source}
        >
          <track kind="captions" srcLang="en" label="English" src={`/video/${film.slug}.vtt`} />
          <a href={film.source}>Open {film.title}</a>
        </video>
        <div className="screening-notes">
          {reel ? (
            <>
              <p>I photographed the airfield and the guitar. The last frame on the strip is an archival portrait of The Wild Feathers.</p>
              <p>The music is from my studio demo. I play a Collings D2H acoustic, Telecaster and pedal steel.</p>
            </>
          ) : (
            <>
              <p>A woman waits in a Terlingua motel room with her bag packed. A car pulls in.</p>
              <p>Score, electric guitar and pedal steel by Preston Wimberly. The film combines AI-generated stills, animated lighting and synthesized sound effects.</p>
            </>
          )}
        </div>
        {reel && <WorkprintIndex start={cue?.at} />}
        <div className="screening-links">
          <Link className="text-link" href={`/#${film.slug}`}>← {reel ? "Selected work" : "Independent work"}</Link>
          {cue ? (
            <Link className="text-link" href="/films/workprint/">Watch from the beginning</Link>
          ) : (
            <Link className="text-link" href={reel ? "/films/passing/" : "/films/workprint/"}>
              Watch {reel ? "Passing" : "Workprint"} →
            </Link>
          )}
        </div>
      </main>
      <footer className="site-footer">
        <p>© 2026 Preston Wimberly</p>
        <Link href="/#work">All selected work</Link>
        <Link href="/#contact">Contact</Link>
      </footer>
    </>
  );
}
