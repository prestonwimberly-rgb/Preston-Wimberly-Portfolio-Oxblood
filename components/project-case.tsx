import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";
import { GuitarCampaign } from "@/components/guitar-campaign";
import imageManifest from "@/config/images.json";
import type { Project, ProjectArtifact } from "@/data/projects";

function ArtifactImage({ artifact, priority = false, sizes }: { artifact: ProjectArtifact; priority?: boolean; sizes?: string }) {
  const source = imageManifest[artifact.src as keyof typeof imageManifest];
  const crop = artifact.crop;
  const scale = crop ? source.width / crop.width : 1;
  return (
    <a className="artifact-image" href={artifact.src} aria-label={`Open full-size image: ${artifact.alt}`}
      style={{ aspectRatio: crop ? `${crop.width} / ${crop.height}` : artifact.aspect ?? (artifact.format === "portrait" ? "390 / 844" : "8 / 5") }}>
      <ResponsiveImage src={artifact.src} alt={artifact.alt} priority={priority}
        sizes={sizes ?? (artifact.format === "portrait" ? "(max-width: 760px) 74vw, 24vw" : `(max-width: 760px) ${Math.ceil(100 * scale)}vw, ${Math.ceil(60 * scale)}vw`)}
        objectFit="contain" style={crop ? {
          width: `${source.width / crop.width * 100}%`, height: `${source.height / crop.height * 100}%`,
          left: `${-crop.left / crop.width * 100}%`, top: `${-crop.top / crop.height * 100}%`,
          maxWidth: "none",
        } : undefined} />
    </a>
  );
}

const phoneCaptureSizes = "(max-width: 760px) min(390px, calc(100vw - 32px)), 24vw";

function CaptureCaption({ artifact, desktopCapture }: { artifact: ProjectArtifact; desktopCapture?: string }) {
  return <figcaption>
    {artifact.caption}{artifact.credit ? <span>{artifact.credit}</span> : null}
    {desktopCapture ? <a className="text-link case-full-capture-link" href={desktopCapture}>View full-size desktop capture</a> : null}
  </figcaption>;
}

function CaseArtifacts({ project, leading = false }: { project: Project; leading?: boolean }) {
  const artifacts = leading
    ? project.leadArtifacts ?? project.artifacts
    : project.artifacts.filter(artifact => artifact.src !== project.image);
  const desktop = project.mobileLeadArtifact
    ? artifacts.find(artifact => artifact.format === "landscape")
    : undefined;
  const showHeading = leading || !project.leadArtifacts?.length;
  const isSession = project.theme === "studio";
  return (
    <section className={leading ? "case-artifacts case-artifacts-lead" : "case-artifacts"}
      aria-labelledby={showHeading ? "case-artifacts-title" : undefined}
      aria-label={showHeading ? undefined : "Supporting photographs"}>
      {leading ? (
        <header className="case-artifact-label">
          <h2 id="case-artifacts-title">{project.artifactTitle}</h2>
        </header>
      ) : showHeading ? (
        <header className="case-section-heading">
          <p className="section-number">The work</p>
          <div><h2 id="case-artifacts-title">{project.artifactTitle}</h2><p>{project.artifactIntro}</p></div>
        </header>
      ) : null}
      <div className="artifact-grid">
        {artifacts.map(artifact => {
          const phone = artifact.src === project.mobileLeadArtifact;
          const variant = artifact === desktop ? " case-wide-only" : phone ? " case-phone-evidence" : "";
          return (
            <figure className={`artifact artifact-${artifact.format}${variant}`} key={artifact.src}>
              <ArtifactImage artifact={artifact} priority={leading && artifact !== desktop} sizes={phone ? phoneCaptureSizes : undefined} />
              <CaptureCaption artifact={artifact} desktopCapture={phone ? desktop?.src : undefined} />
            </figure>
          );
        })}
      </div>
      {project.leadArtifactSource && leading ? (
        <a className="text-link case-source" href={project.leadArtifactSource.href} target="_blank" rel="noreferrer">
          {project.leadArtifactSource.label} <span aria-hidden="true">↗</span>
        </a>
      ) : null}
      {isSession ? <p className="case-capture-intro">{project.artifactIntro}</p> : null}
    </section>
  );
}

function CaseDecision({ project }: { project: Project }) {
  return (
    <section className="case-decision" aria-labelledby="case-decision-title">
      <p className="section-number">The decision</p>
      <div>
        <h2 id="case-decision-title">{project.decisionTitle}</h2>
        {project.decision.map(p => <p key={p}>{p}</p>)}
        {project.recording ? (
          <a className="text-link" href={project.recording.href} target="_blank" rel="noreferrer">
            {project.recording.label} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
    </section>
  );
}

export function ProjectCase({ project, nextProject }: { project: Project; nextProject: Project }) {
  const hasLeadArtifacts = Boolean(project.leadArtifacts?.length);
  const isWorkshop = project.theme === "workshop";
  const pairedCaptures = Boolean(project.mobileLeadArtifact);
  const brief = (
    <div className="case-brief">
      <h2>{project.headline}</h2>
      <p>{project.summary}</p>
      <div className="case-status">
        {project.theme !== "archive" ? <span>{project.engagementType}</span> : null}
        <strong>{project.status}</strong>
      </div>
    </div>
  );
  const image = (
    <figure className="case-image">
      <div className="case-image-frame" style={{ aspectRatio: project.imageAspect ?? "16 / 9" }}>
        <ResponsiveImage src={project.image} alt={project.imageAlt} priority={!hasLeadArtifacts} sizes="100vw"
          style={{ objectPosition: project.imagePosition ?? "center" }} objectFit={project.imageFit ?? "contain"} />
      </div>
      <figcaption>{project.imageCaption}{project.imageCredit ? <span>{project.imageCredit}</span> : null}</figcaption>
    </figure>
  );
  return (
    <main className={`case-study case-theme-${project.theme}`} id="case-content">
      <header className="case-hero">
        <div>
          <p className="project-kicker">
            <span className="project-index">{project.chapterNumber}</span>
            {project.chapter}
            <span className="project-year">{project.year}</span>
          </p>
          <h1>{project.title}</h1>
        </div>
        <div>
          <p className="case-role-line">{project.caseRole ?? project.role}</p>
          {project.liveUrl ? (
            <a className="text-link case-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">
              {project.liveLabel} <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
      </header>

      {hasLeadArtifacts || pairedCaptures ? <CaseArtifacts project={project} leading /> : image}

      {hasLeadArtifacts ? (
        <div className="case-strategy">
          <div>
            {brief}
            <CaseDecision project={project} />
          </div>
          {project.detailArtifact ? (
            <figure className="artifact">
              <ArtifactImage artifact={project.detailArtifact} />
              <CaptureCaption artifact={project.detailArtifact} />
            </figure>
          ) : null}
        </div>
      ) : null}

      <section className="case-ownership" aria-label="Project overview">
        {!hasLeadArtifacts ? brief : null}
        <div>
          <h2>My role</h2>
          {project.caseRole ? <p className="case-role">{project.scope}</p> : null}
          <p>{project.ownership}</p>
        </div>
        <div>
          <h2>{project.theme === "archive" ? "Sources" : project.theme === "studio" ? "Session work" : "Working together"}</h2>
          <p>{project.collaboration}</p>
          <p className="case-place">{project.place}</p>
        </div>
        {project.collaborationExample ? (
          <>
            <div className="case-example">
              <h3 className="collaboration-label" id="case-collaboration-example">The request</h3>
              <p>{project.collaborationExample.request}</p>
            </div>
            <div className="case-example">
              <h3 className="collaboration-label">My response</h3>
              <p>{project.collaborationExample.response}</p>
              <a className="text-link" href={project.collaborationExample.href} target="_blank" rel="noreferrer">
                {project.collaborationExample.label} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </>
        ) : null}
      </section>

      {project.filmComparison ? (
        <section className="case-artifacts film-comparison" id="film-direction" aria-labelledby="film-direction-title">
          <header className="case-section-heading">
            <p className="section-number">Film direction</p>
            <h2 id="film-direction-title">{project.filmComparison.title}</h2>
          </header>
          <div className="film-viewer">
            <fieldset className="film-switch" aria-label="Compare the film titles">
              <label><input type="radio" name="film-view" value="original" /><span>Original</span></label>
              <label><input type="radio" name="film-view" value="revised" defaultChecked /><span>Revised</span></label>
              <label><input type="radio" name="film-view" value="both" /><span>Both cuts</span></label>
            </fieldset>
            <div className="artifact-grid">
              {project.filmComparison.frames.map(frame => (
                <figure className="artifact artifact-landscape" key={frame.src}>
                  <ArtifactImage artifact={frame} sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 999px) 90vw, 60vw" />
                  <CaptureCaption artifact={frame} />
                </figure>
              ))}
            </div>
          </div>
          <p className="film-direction-copy">{project.filmComparison.direction}</p>
        </section>
      ) : null}

      {hasLeadArtifacts ? image : null}

      {project.slug === "wild-feathers" ? (
        <aside className="case-reading" aria-label="Read the writing">
          <p className="section-number">From “Willie in Las Vegas”</p>
          <blockquote>“We left the most spiritual moment of my professional life and walked straight to a craps table.”</blockquote>
          <p>From memory, on tour in 2013.</p>
          <a className="text-link" href="https://thewildfeathersband.com/field-notes/willie-in-las-vegas/" target="_blank" rel="noreferrer">Read the essay <span aria-hidden="true">↗</span></a>
        </aside>
      ) : null}

      {!pairedCaptures ? <CaseArtifacts project={project} /> : null}

      {!hasLeadArtifacts ? <CaseDecision project={project} /> : null}

      {project.printAd ? (
        <section className="case-print" aria-labelledby="case-print-title">
          <div className="case-print-content">
            <p className="section-number">Print advertisement</p>
            <h2 id="case-print-title">{project.printAd.title}</h2>
          </div>
          <div className="case-print-ad">
            <figure className="artifact">
              <ArtifactImage artifact={project.printAd.artifact} sizes="(max-width: 760px) min(560px, calc(100vw - 32px)), 560px" />
              <figcaption>{project.printAd.artifact.caption}</figcaption>
            </figure>
            <details>
              <summary>Read the ad copy</summary>
              {project.printAd.transcript.map(line => <p key={line}>{line}</p>)}
            </details>
          </div>
          <div className="case-program">
            <h3>In the printed program</h3>
            <div className="case-print-photos">
              {project.printAd.programPhotos.map(photo => (
                <figure className="artifact" key={photo.src}>
                  <ArtifactImage artifact={photo} sizes="(max-width: 592px) calc(50vw - 24px), 272px" />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="case-outcome" aria-labelledby="case-outcome-title">
        <p className="section-number">What changed</p>
        <div><h2 id="case-outcome-title">{project.outcomeTitle}</h2>{project.outcome.map(p => <p key={p}>{p}</p>)}
          {project.liveUrl ? <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">{project.liveLabel} <span aria-hidden="true">↗</span></a> : null}
        </div>
      </section>
      {isWorkshop ? <GuitarCampaign motionStudy={project.motionStudy} /> : null}
      {project.motionStudy && !isWorkshop ? (
        <section className="motion-study" aria-labelledby="motion-study-title">
          <details>
            <summary id="motion-study-title">Supporting motion study <span>Higgsfield · 5 seconds</span></summary>
            <figure>
              <video controls muted playsInline preload="none" poster={project.motionStudy.poster} aria-describedby="motion-study-caption">
                <source src={project.motionStudy.src} type="video/mp4" />
                <a href={project.motionStudy.src}>Download the motion study</a>
              </video>
              <figcaption id="motion-study-caption">{project.motionStudy.description}</figcaption>
            </figure>
          </details>
        </section>
      ) : null}
      <nav className="next-project" aria-label="Next project">
        <Link href={`/work/${nextProject.slug}/`} className="next-link">
          <span className="next-photo">
            <ResponsiveImage src={nextProject.theme === "studio" ? "/images/preston-stage.jpeg" : nextProject.image}
              alt="" sizes="(max-width: 760px) 100vw, 32vw" />
          </span>
          <span>
            <span className="section-number inverse">Next project</span>
            <span className="next-title">{nextProject.navTitle ?? nextProject.title}</span>
          </span>
          <span className="next-arrow" aria-hidden="true">→</span>
        </Link>
      </nav>
    </main>
  );
}
