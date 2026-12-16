import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { workprintChapters } from "@/data/films.mjs";
import { featuredProjects } from "@/data/projects";
import { mailtoHref, siteConfig } from "@/lib/site";
import { homeStructuredData } from "@/lib/structured-data";

const projectLinks: Record<string, { anchor: string; label: string } | undefined> = {
  "texas-aviation-partners": { anchor: "film-direction", label: "Film direction" },
  "wimberly-guitars": { anchor: "print-concept", label: "Print concept" },
};

const inquiryHref = mailtoHref("Creative direction conversation");

const writing = [
  {
    type: "Essay · Guitar making",
    title: "On the slowness of oil",
    description:
      "A letter from the guitar bench about oil, patience and inheritance.",
    href: "https://wimberlycustomguitars.com/build-journal",
  },
  {
    type: "Profile · Aviation leadership",
    title: "Jim Wimberly: Fifty years on the field",
    description:
      "TAP asked for more about Jim’s time at Southwest Airlines. I traced its influence on how TAP runs airports today.",
    href: "https://texasaviationpartners.com/about/jim-wimberly/",
  },
];

export default function Home() {
  return (
    <>
      <StructuredData data={homeStructuredData(featuredProjects)} />
      <SiteHeader home skipHref="#main-content" />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title">Preston <span>Wimberly</span></h1>
          <figure className="hero-visual">
            <div className="hero-image">
              <ResponsiveImage
                src="/images/tap-runway-cover.jpg"
                alt="A driver steers a green tractor across the yellow pavement markings at San Marcos Regional Airport."
                priority
                sizes="(max-width: 650px) 150vw, (orientation: portrait) 140vw, 100vw"
              />
            </div>
            <figcaption>
              <Link className="hero-link" href="/work/texas-aviation-partners/" aria-label="Texas Aviation Partners case study">
                Texas Aviation Partners <span aria-hidden="true">↗</span>
              </Link>
              <span>Runway maintenance. Photograph by Preston Wimberly.</span>
            </figcaption>
          </figure>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-title">
          <div className="work-overview">
            <h2 id="work-title" className="section-number">01 / Selected work</h2>
            <p>
              I photographed the airfield, named the guitars and played on the records.
            </p>
          </div>

          <figure className="workprint" id="workprint" aria-labelledby="reel-title">
            <Link className="reel-cover" href="/films/workprint/" aria-labelledby="reel-title reel-action reel-time">
              <ResponsiveImage
                src="/images/workprint.webp"
                alt="A loupe rests above a strip of film on a light table. The frames show a tractor on the runway, the Jack and The Wild Feathers."
                sizes="(max-width: 760px) calc(100vw - 32px), min(90vw, 1500px)"
              />
              <span className="reel-title" id="reel-title">Workprint</span>{" "}
              <span className="reel-action">
                <svg width="15" height="18" viewBox="0 0 15 18" fill="currentColor" aria-hidden="true">
                  <path d="M0 0L15 9L0 18Z" />
                </svg>
                <span id="reel-action">Watch film</span>{" "}
                <span id="reel-time">00:32</span>
              </span>
            </Link>
            <div className="reel-cues" role="group" aria-label="Film chapters and case studies">
              {workprintChapters.map(({ slug, at, frame, path }) => {
                const project = featuredProjects.find(item => item.slug === slug);
                if (!project) throw new Error(`Missing Workprint project: ${slug}`);
                const offset = `00:${String(at).padStart(2, "0")}`;
                return (
                  <div className="reel-chapter" key={slug}>
                    <Link className="reel-play" href={path} aria-label={`Watch ${offset} ${project.chapter}`}>
                      <span className="reel-frame">
                        <ResponsiveImage src={frame} alt="" sizes="(max-width: 760px) 30vw, min(90vw, 1500px)" />
                      </span>
                      <span className="reel-offset">{offset}</span>{" "}
                      <span>{project.chapter}</span>
                    </Link>
                    <Link className="reel-case" href={`/work/${slug}/`} aria-label={`Case study for ${project.title}`}>
                      Case study <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                );
              })}
            </div>
            <figcaption>
              <span>Airfield and guitar photographs by Preston Wimberly. Archival portrait of The Wild Feathers.</span>
              <span>On my studio demo, I play a Collings D2H acoustic, Telecaster and pedal steel.</span>
            </figcaption>
          </figure>

          <div className="project-list">
            {featuredProjects.map((project, index) => {
              const projectLink = projectLinks[project.slug];
              const image = project.homepageImage ?? project.image;
              const imageAlt = project.homepageImageAlt ?? project.imageAlt;
              const imageCaption =
                project.homepageImageCaption ?? project.imageCaption;
              const imageCredit =
                project.homepageImageCredit ?? project.imageCredit;
              const imageFit = project.homepageImageFit ?? project.imageFit;
              const imagePosition = project.imagePosition;
              const imageAspect =
                project.homepageImageAspect ?? project.imageAspect;
              return (
              <article
                className={`project-row project-row-${index + 1} project-image-${imageFit ?? "contain"}`}
                id={project.slug}
                key={project.slug}
              >
                <header className="project-heading">
                  <p className="project-kicker">{project.chapter}</p>
                  <h3><Link href={`/work/${project.slug}/`}>{project.title}</Link></h3>
                </header>
                <figure className="project-visual">
                  <Link
                    className="project-image"
                    href={`/work/${project.slug}/`}
                    style={{ aspectRatio: imageAspect }}
                  >
                    <ResponsiveImage
                      src={image}
                      alt={imageAlt}
                      sizes={project.slug === "wild-feathers" ? "100vw" : "(max-width: 760px) 100vw, 54vw"}
                      style={{ objectPosition: imagePosition ?? "center" }}
                      objectFit={imageFit ?? "cover"}
                    />
                  </Link>
                  <figcaption>
                    {imageCaption}
                    {imageCredit ? <span>{imageCredit}</span> : null}
                  </figcaption>
                </figure>
                <div className="project-copy">
                  <p className="project-premise">
                    {project.homepagePremise ?? project.cardSummary}
                  </p>
                  <p className="project-meta">
                    <span>{project.caseRole ?? project.role}</span><span className="project-year">{project.year}</span>
                  </p>
                  <p className="project-proof">
                    {project.homepageProof ?? project.outcomeTitle}
                  </p>
                  <div className="project-actions">
                    <Link className="text-link" href={`/work/${project.slug}/`} aria-label={`Case study for ${project.title}`}>
                      Case study <span aria-hidden="true">→</span>
                    </Link>
                    {projectLink ? (
                      <Link className="text-link" href={`/work/${project.slug}/#${projectLink.anchor}`}>
                        {projectLink.label} <span aria-hidden="true">↗</span>
                      </Link>
                    ) : null}
                    {project.slug === "texas-aviation-partners" ? (
                      <a className="text-link" href="https://texasaviationpartners.com/capabilities/" target="_blank" rel="noreferrer">
                        Service pages <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                    {project.slug === "wild-feathers" ? (
                      <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                        Visit the live archive <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                  </div>
                </div>
                {project.slug === "wild-feathers" ? (
                  <blockquote className="project-excerpt">
                    <p>“We left the most spiritual moment of my professional life and walked straight to a craps table.”</p>
                    <cite>
                      <a className="text-link" href="https://thewildfeathersband.com/field-notes/willie-in-las-vegas/" target="_blank" rel="noreferrer">
                        Read “Willie in Las Vegas” <span aria-hidden="true">↗</span>
                      </a>
                    </cite>
                  </blockquote>
                ) : null}
              </article>
              );
            })}
          </div>
        </section>

        <section className="section writing-section" id="writing" aria-labelledby="writing-title">
          <h2 id="writing-title"><span className="section-number">02 / </span>Writing</h2>
          <article className="essay-feature">
            <div>
              <p className="project-kicker">Personal essay</p>
              <h3 id="essay-title">Becoming Sir</h3>
            </div>
            <div>
              <blockquote>
                “We meet our fathers somewhere in the middle of their lives and assume they have always been that age.”
              </blockquote>
              <Link className="text-link" id="essay-action" href="/writing/becoming-sir/" aria-labelledby="essay-title essay-action">
                Read the essay <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
          <div className="writing-list">
            {writing.map((item) => (
              <a className="writing-card" href={item.href} key={item.title} target="_blank" rel="noreferrer">
                <p>{item.type}</p>
                <h3>{item.title}</h3>
                <span>{item.description}</span>
                <b aria-hidden="true">↗</b>
              </a>
            ))}
          </div>
        </section>

        <section className="section independent-section" id="independent" aria-labelledby="independent-title">
          <h2 id="independent-title"><span className="section-number">03 / </span>Independent work</h2>
          <article className="film-feature" id="afterlight">
            <div className="film-art">
              <ResponsiveImage
                src="/images/afterlight.webp"
                alt="Copper and blue strands of light cross above a mountain lake and reflect in the water."
                sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 832px) 90vw, min(53.33vw, 768px)"
              />
            </div>
            <div className="film-copy">
              <p className="project-kicker">Film &amp; playable steel <span id="afterlight-time" className="project-year">00:48</span></p>
              <h3 id="afterlight-title">Afterlight</h3>
              <p id="afterlight-story">
                The low part moves the copper strands. The high part moves the
                blue ones. A single G from the last chord gave the playable
                ten-string E9 pedal steel its voice.
              </p>
              <p className="film-credit" id="afterlight-credit">
                Both pedal steel parts by Preston Wimberly. The two recordings drive the 3D animation.
              </p>
              <a
                id="afterlight-action"
                className="text-link"
                href="https://prestonwimberly.com/afterlight"
                target="_blank"
                rel="noreferrer"
                aria-labelledby="afterlight-title afterlight-action afterlight-time"
                aria-describedby="afterlight-story afterlight-credit"
              >
                Watch the film &amp; play along <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="film-feature" id="passing">
            <div className="film-art" style={{ aspectRatio: "20 / 9" }}>
              <ResponsiveImage
                src="/images/passing.jpg"
                alt="A woman leans toward a motel window as headlights approach across the gravel at dusk."
                sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 832px) 90vw, min(53.33vw, 768px)"
              />
            </div>
            <div className="film-copy">
              <p className="project-kicker">Short film · Original score <span id="passing-time" className="project-year">01:00</span></p>
              <h3 id="passing-title">Passing</h3>
              <p id="passing-story">A woman waits in a Terlingua motel room with her bag packed.</p>
              <p className="film-credit" id="passing-credit">
                Score, electric guitar and pedal steel by Preston Wimberly.
                The film combines AI-generated stills, animated lighting and synthesized sound effects.
              </p>
              <Link
                id="passing-action"
                className="text-link"
                href="/films/passing/"
                aria-labelledby="passing-title passing-action passing-time"
                aria-describedby="passing-story passing-credit"
              >
                Watch with sound <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
          <article className="film-feature" id="frontier-silence">
            <div className="film-art" style={{ aspectRatio: "8 / 5" }}>
              <ResponsiveImage
                src="/frontier-silence/media/wide.jpg"
                alt="A rider on horseback watches blue and gold strands circle an eclipse above a desert lake."
                sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 832px) 90vw, min(53.33vw, 768px)"
              />
            </div>
            <div className="film-copy">
              <p className="project-kicker">Interactive film <span id="frontier-silence-time" className="project-year">03:19</span></p>
              <h3 id="frontier-silence-title">Frontier Silence</h3>
              <p id="frontier-silence-story">
                A cowgirl follows a telegraph line across the basin. As the guitar
                swells, six wires come loose and rise into the sky.
              </p>
              <p className="film-credit" id="frontier-silence-credit">
                Film by Preston Wimberly. The recording drives the motion of the wires.
                The horse and rider are AI-generated.
              </p>
              <a
                id="frontier-silence-action"
                className="text-link"
                href="/frontier-silence/"
                aria-labelledby="frontier-silence-title frontier-silence-action frontier-silence-time"
                aria-describedby="frontier-silence-story frontier-silence-credit"
              >
                Explore the film <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
          <Link className="writing-card" href="/work/preston-session-site/">
            <p>Website · Session musician</p>
            <h3>The right part, played like it matters.</h3>
            <span>A website built around the first question a producer asks. What does he sound like?</span>
            <b aria-hidden="true">→</b>
          </Link>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-image">
            <ResponsiveImage
              src="/images/preston-about-pines.jpg"
              alt="Preston Wimberly smiling in front of pine branches."
              sizes="(max-width: 760px) 100vw, 46vw"
            />
          </div>
          <div className="about-copy">
            <h2 id="about-title" className="section-number">04 / About</h2>
            <p className="about-lead">
              I’m a creative director and producer based in Salt Lake City, Utah.
              I write, photograph, design and direct.
            </p>
            <p>
              At Texas Aviation Partners, I led the website redesign, wrote the
              service pages and photographed the airfields. I build guitars with
              my father, Jim, at Wimberly Custom Guitars. I named the models
              and developed the brand.
            </p>
            <p>
              I sold advertising at Texas Monthly. Later, I made
              records for Warner Bros. with The Wild Feathers and toured and
              recorded with Jamestown Revival.
            </p>
            <p>
              I have a home studio where I write and record original music
              for creative projects. For Passing, I wrote the score and
              played electric guitar and pedal steel.
            </p>
            <div className="about-links">
              <a className="text-link resume-link" href="/downloads/preston-wimberly-resume.pdf">
                Résumé <span>PDF · 1 page</span> <span aria-hidden="true">↓</span>
              </a>
              <Link className="text-link" href="/films/passing/">
                Watch Passing <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Let’s talk.</h2>
          <p className="contact-fit">
            I’m open to agency and in-house roles in creative direction,
            creative production, brand strategy and editorial work.
            I also take on independent projects in branding,
            web design, photography and original music.
          </p>
          <a href={inquiryHref}>{siteConfig.email}</a>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Preston Wimberly</p>
        <a href="#work">Selected work</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
