import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import imageManifest from "@/config/images.json";
import { featuredProjects } from "@/data/projects";
import { mailtoHref, siteConfig } from "@/lib/site";
import { homeStructuredData } from "@/lib/structured-data";

const projectLinks: Record<string, { anchor: string; label: string } | undefined> = {
  "texas-aviation-partners": { anchor: "film-direction", label: "Compare the film titles" },
  "wimberly-guitars": { anchor: "print-concept", label: "View the print concept" },
};

const inquiryHref = mailtoHref("Creative direction conversation");

const heroIndex = [
  { number: "01", href: "/work/texas-aviation-partners/", title: "Texas Aviation Partners", fact: "Website redesign, service copy, and airport photography" },
  { number: "02", href: "/work/wimberly-guitars/", title: "Wimberly Guitars", fact: "Workshop with an open build waitlist" },
  { number: "03", href: "/work/wild-feathers/", title: "The Wild Feathers", fact: "Public archive of 410 performance records" },
];

const writing = [
  {
    type: "Website copy · Aviation",
    title: "Texas Aviation Partners service pages",
    description:
      "I wrote these pages to help airport owners find the service they need and see where TAP has done that work.",
    href: "https://texasaviationpartners.com/capabilities/",
  },
  {
    type: "Essay · Craft & brand voice",
    title: "On the slowness of oil",
    description:
      "A letter from the guitar bench about patience, inheritance, and the time real materials require.",
    href: "https://wimberlycustomguitars.com/build-journal",
  },
  {
    type: "First-person essay · Music",
    title: "Willie in Las Vegas",
    description:
      "My father’s Martin, Willie Nelson’s stage, and a badly timed visit to a craps table. A firsthand account of the 2013 tour.",
    href: "https://thewildfeathersband.com/field-notes/willie-in-las-vegas/",
  },
  {
    type: "Profile · Aviation leadership",
    title: "Jim Wimberly: Fifty years on the field",
    description:
      "A profile of Jim Wimberly, from municipal airports through Southwest Airlines and back to Texas aviation.",
    href: "https://texasaviationpartners.com/about/jim-wimberly/",
  },
  {
    type: "Independent practice · Positioning",
    title: "The right part, played like it matters.",
    description:
      "A focused session-musician offer where producers can hear the work, understand the process, and start a project.",
    href: "/work/preston-session-site/",
  },
];

export default function Home() {
  return (
    <>
      <StructuredData data={homeStructuredData(featuredProjects)} />
      <SiteHeader
        skipHref="#main-content"
        navAriaLabel="Primary navigation"
        workLink={{ href: "#work", label: "Work" }}
        secondaryLink={{ href: "#about", label: "About", narrow: true }}
        contactHref={inquiryHref}
        contactLongLabel="Let’s talk"
      />

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-intro">
              <p className="eyebrow">Creative Director</p>
            </div>
            <h1 id="hero-title">
              Clear direction.<br />
              <em>Finished work.</em>
            </h1>
            <p className="hero-summary">
              I led an airport company’s website redesign, founded a guitar
              workshop, and built a public archive of my years on tour.
            </p>
            <ol className="hero-index" aria-label="Selected case studies">
              {heroIndex.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span className="hero-index-number" aria-hidden="true">{item.number}</span>
                    <span className="hero-index-title">{item.title}</span>
                    <span className="hero-index-fact">{item.fact}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className="hero-bottom">
              <a className="text-link" href="#work">
                All work <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="#writing">
                Writing samples <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <figure className="hero-visual">
            <div className="hero-image">
              <ResponsiveImage
                src="/images/tap-tractor.jpg"
                alt="A green tractor tows runway-maintenance equipment across a runway beneath large clouds."
                priority
                sizes="(max-width: 760px) 100vw, 1280px"
              />
            </div>
            <figcaption>
              A tractor works across an airport runway.
              <span>Photograph by Preston Wimberly</span>
            </figcaption>
          </figure>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <p className="section-number">01 / Selected work</p>
            <h2 id="work-title">Selected work.</h2>
          </div>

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
                  {project.slug === "wild-feathers" ? (
                    <blockquote className="project-excerpt">
                      <p>“We left the most spiritual moment of my professional life and walked straight to a craps table.”</p>
                      <cite><a href="https://thewildfeathersband.com/field-notes/willie-in-las-vegas/" target="_blank" rel="noreferrer">Read “Willie in Las Vegas” <span aria-hidden="true">↗</span></a></cite>
                    </blockquote>
                  ) : null}
                  <p className="project-meta">
                    <span>{project.caseRole ?? project.role}</span><span className="project-year">{project.year}</span>
                  </p>
                  <p className="project-proof">
                    {project.homepageProof ?? project.outcomeTitle}
                  </p>
                  <Link className="text-link" href={`/work/${project.slug}/`}>
                    Read the case study <span aria-hidden="true">↗</span>
                  </Link>
                  {projectLink ? (
                    <p className="project-live-link">
                      <Link className="text-link" href={`/work/${project.slug}/#${projectLink.anchor}`}>
                        {projectLink.label} <span aria-hidden="true">↗</span>
                      </Link>
                    </p>
                  ) : null}
                  {project.slug === "wild-feathers" ? <p className="project-live-link"><a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">Visit the live archive <span aria-hidden="true">↗</span></a></p> : null}
                </div>
              </article>
              );
            })}
          </div>
        </section>

        <section className="practice-note" aria-labelledby="practice-title">
          <div>
            <p className="section-number">02 / Working method</p>
            <h2 id="practice-title">Start with the people doing the work.</h2>
          </div>
          <p className="practice-note-copy">
            Texas Aviation Partners wanted readers to know more about Jim
            Wimberly’s years at Southwest Airlines. I wrote a profile that
            connects his time at the airline to how TAP runs airports today.
          </p>
        </section>

        <section className="section writing-section" id="writing" aria-labelledby="writing-title">
          <div className="section-heading compact-heading">
            <p className="section-number">03 / Writing & independent work</p>
            <h2 id="writing-title">The work continues in words.</h2>
          </div>
          <div className="writing-list">
            {writing.map((item) => {
              const external = item.href.startsWith("http");
              return (
                <a
                  className="writing-card"
                  href={item.href}
                  key={item.title}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                >
                  <p>{item.type}</p>
                  <h3>{item.title}</h3>
                  <span>{item.description}</span>
                  <b aria-hidden="true">↗</b>
                </a>
              );
            })}
          </div>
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
            <p className="section-number">04 / About</p>
            <h2 id="about-title">Different fields. The same editorial judgment.</h2>
            <p className="about-lead">
              I’m Preston Wimberly, a Creative Director based in San Marcos, Texas.
              I’m planning to relocate to Salt Lake City, Utah. I help businesses clarify their
              position and carry it into the work people read, see, and use.
            </p>
            <p>
              From 2008 to 2011, I sold advertising at Texas Monthly. It was my
              first job out of college, where I learned how reporting, design,
              and editing make a story land. With The Wild Feathers, I played
              lead guitar and pedal steel, wrote songs, and contributed to
              photography and album artwork. I played on the band’s first two
              studio albums for Warner Bros. and later toured and recorded
              with Jamestown Revival. Guitar building brought that
              judgment to materials and product storytelling; aviation brought
              it to an operational business, where every claim has to hold up
              against the work.
            </p>
            <a className="text-link" href={inquiryHref}>
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link resume-link" href="/downloads/preston-wimberly-resume.pdf">
              Résumé <span>PDF · 1 page</span> <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">Creative direction · Writing · Art direction</p>
          <h2 id="contact-title">Let’s talk about the work.</h2>
          <p className="contact-fit">
            I’m open to agency and in-house roles in creative direction, brand,
            and editorial work. For independent projects, I can help with brand
            positioning, a website launch or refresh, or photography and sales
            materials. Tell me about the team or assignment.
          </p>
          <a href={inquiryHref}>Start a conversation ↗</a>
          <p className="contact-email"><a href={inquiryHref}>{siteConfig.email}</a></p>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Preston Wimberly</p>
        <p>Creative Director · Brand strategy · Editorial direction</p>
        <a href="#hero-title">Back to top ↑</a>
      </footer>
    </>
  );
}
