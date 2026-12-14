import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import imageManifest from "@/config/images.json";
import { featuredProjects } from "@/data/projects";
import { mailtoHref, siteConfig } from "@/lib/site";
import { homeStructuredData } from "@/lib/structured-data";

const projectLinks: Record<string, { anchor: string; label: string } | undefined> = {
  "texas-aviation-partners": { anchor: "film-direction", label: "Film comparison" },
  "wimberly-guitars": { anchor: "print-concept", label: "Print concept" },
};

const inquiryHref = mailtoHref("Creative direction conversation");
const reel = "/video/workprint.mp4";
const chapters = [
  { title: "The Airfield", at: 4, frame: "/images/workprint-1.webp" },
  { title: "The Object", at: 12, frame: "/images/workprint-2.webp" },
  { title: "The Road", at: 20, frame: "/images/workprint-3.webp" },
];

const writing = [
  {
    type: "Essay · Guitar making",
    title: "On the slowness of oil",
    description:
      "A letter from the guitar bench about oil, patience and inheritance.",
    href: "https://wimberlycustomguitars.com/build-journal",
  },
  {
    type: "First-person essay · Music",
    title: "Willie in Las Vegas",
    description:
      "My father’s Martin, Willie Nelson’s stage and a badly timed visit to a craps table. From the 2013 tour.",
    href: "https://thewildfeathersband.com/field-notes/willie-in-las-vegas/",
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
      <SiteHeader home skipHref="#main-content" contactHref={inquiryHref} />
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
            <a className="reel-cover" href={reel} aria-labelledby="reel-action reel-title reel-time">
              <ResponsiveImage
                src="/images/workprint.webp"
                alt="A loupe rests above a strip of film on a light table. The frames show a tractor on the runway, the Jack and The Wild Feathers."
                sizes="(max-width: 760px) calc(100vw - 32px), min(90vw, 1500px)"
              />
              <span className="reel-title" id="reel-title">Workprint</span>
              <span className="reel-action">
                <svg width="15" height="18" viewBox="0 0 15 18" fill="currentColor" aria-hidden="true">
                  <path d="M0 0L15 9L0 18Z" />
                </svg>
                <span id="reel-action">Play film</span>
                <span id="reel-time">00:32</span>
              </span>
            </a>
            <div className="reel-cues" role="group" aria-label="Play from a chapter">
              {chapters.map(({ title, at, frame }) => (
                <a key={title} href={`${reel}#t=${at}`} aria-label={`Play ${title} from ${at} seconds`}>
                  <span className="reel-frame">
                    <ResponsiveImage src={frame} alt="" sizes="(max-width: 760px) 30vw, min(90vw, 1500px)" />
                  </span>
                  <span className="reel-offset">00:{String(at).padStart(2, "0")}</span>
                  <span>{title}</span>
                </a>
              ))}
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
              // Scale past the frame so the capture's browser edge falls outside it.
              const imageStyle = project.homepageImageCrop
                ? {
                    width: `${(imageManifest[image as keyof typeof imageManifest].width / project.homepageImageCrop.width) * 100}%`,
                    height: `${(imageManifest[image as keyof typeof imageManifest].height / project.homepageImageCrop.height) * 100}%`,
                    maxWidth: "none",
                    objectPosition: "left top",
                  }
                : { objectPosition: imagePosition ?? "center" };

              return (
              <article
                className={`project-row project-row-${index + 1} project-image-${imageFit ?? "contain"}`}
                id={project.slug}
                key={project.slug}
              >
                <header className="project-heading">
                  <p className="project-kicker"><span className="project-index">{project.chapterNumber}</span>{project.chapter}</p>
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
                      style={imageStyle}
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
          <Link className="essay-feature" href="/writing/becoming-sir/" aria-labelledby="essay-title essay-action">
            <div>
              <p className="project-kicker">Personal essay</p>
              <h3 id="essay-title">Becoming Sir</h3>
            </div>
            <div>
              <blockquote>
                “We meet our fathers somewhere in the middle of their lives and assume they have always been that age.”
              </blockquote>
              <span className="text-link" id="essay-action">
                Read the essay <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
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
          <a
            className="film-feature"
            id="afterlight"
            href="https://prestonwimberly.com/afterlight"
            target="_blank"
            rel="noreferrer"
            aria-labelledby="afterlight-title afterlight-action"
          >
            <div className="film-art">
              <ResponsiveImage
                src="/images/afterlight.webp"
                alt="Copper and blue strands of light cross above a mountain lake and reflect in the water."
                sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 832px) 90vw, min(53.33vw, 768px)"
              />
            </div>
            <div className="film-copy">
              <p className="project-kicker">Film &amp; playable steel <span className="project-year">00:48</span></p>
              <h3 id="afterlight-title">Afterlight</h3>
              <p>
                I played both pedal steel parts. You can follow the low one in
                copper and the high one in blue. A single G from the last chord
                gave the ten-string E9 its voice.
              </p>
              <span id="afterlight-action" className="text-link">
                Watch the film &amp; play along <span aria-hidden="true">↗</span>
              </span>
            </div>
          </a>
          <a
            className="film-feature"
            id="passing"
            href="/video/passing.mp4?v=9321ebeb"
            aria-labelledby="passing-title passing-action passing-time"
            aria-describedby="passing-credit"
          >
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
              <p id="passing-credit">
                A woman waits in a Terlingua motel room with her bag packed.
                I wrote the score and played every part on electric guitar and pedal steel.
              </p>
              <span id="passing-action" className="text-link">
                Watch with sound <span aria-hidden="true">↗</span>
              </span>
            </div>
          </a>
          <Link className="writing-card" href="/work/preston-session-site/">
            <p>Website · Session musician</p>
            <h3>The right part, played like it matters.</h3>
            <span>A website built around the first question a producer asks. What does he sound like?</span>
            <b aria-hidden="true">→</b>
          </Link>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <figure>
            <div className="about-image">
              <ResponsiveImage
                src="/images/preston-stage.jpeg"
                alt="Preston Wimberly, wearing a wide-brimmed hat, plays an electric guitar under amber stage lights."
                sizes="(max-width: 760px) 100vw, 46vw"
                style={{ objectPosition: "62% center" }}
              />
            </div>
            <figcaption>Preston Wimberly in performance.</figcaption>
          </figure>
          <div className="about-copy">
            <h2 id="about-title" className="section-number">04 / About</h2>
            <p className="about-lead">
              I’ve sold advertising at Texas Monthly, toured the country in a band,
              founded a guitar company and led creative work for airports.
              I write, photograph, design and direct.
            </p>
            <p>
              Texas Monthly was my first job out of college. From 2008 to 2011,
              I worked with ranch and real estate advertisers and the magazine’s
              art team to get copy and photographs to press.
            </p>
            <p>
              In The Wild Feathers, I played lead guitar and pedal steel, wrote
              songs and worked on the photography and album art. I played on our
              first two records for Warner Bros. and later toured and recorded
              with Jamestown Revival.
            </p>
            <p>
              I’m a creative director in San Marcos, Texas. I’m planning a move
              to Salt Lake City, Utah.
            </p>
            <a className="text-link resume-link" href="/downloads/preston-wimberly-resume.pdf">
              Résumé <span>PDF · 1 page</span> <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Let’s talk.</h2>
          <p className="contact-fit">
            I’m open to agency and in-house roles in creative direction, brand
            and editorial work. I also take on independent projects in branding,
            web design and photography.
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
