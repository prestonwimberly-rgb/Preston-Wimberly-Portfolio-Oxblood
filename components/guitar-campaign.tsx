import { ResponsiveImage } from "@/components/responsive-image";
import type { Project } from "@/data/projects";

const printSpread = "/images/wimberly-jack-print-spread.webp";
const printSizes = "(max-width: 760px) calc(100vw - 32px), min(90vw, clamp(640px, 96svh, 960px))";

export function GuitarCampaign({ motionStudy }: { motionStudy?: Project["motionStudy"] }) {
  return (
    <section className="campaign" aria-labelledby="campaign-title">
      <div className="campaign-print" id="print-concept">
        <header className="campaign-intro">
          <p className="section-number">Speculative · Not launched</p>
          <h2 id="campaign-title">The mark you’d never fix.</h2>
        </header>
        <figure>
          <a className="campaign-spread" href={printSpread}>
            <span className="campaign-spread-label">
              <span className="section-number">01 / The Jack</span>
              <span className="text-link">View full size <span aria-hidden="true">↗</span></span>
            </span>
            <span className="campaign-spread-image">
              <ResponsiveImage
                src={printSpread}
                alt="An open spread pairs “The first mark is yours.” with a close view of the Jack’s tooled leather and bronze knobs."
                sizes={`(prefers-reduced-motion: no-preference) min(270vw, 2240px), ${printSizes}`}
                objectFit="contain"
              />
            </span>
          </a>
          <figcaption>Print advertisement concept · Unpublished Blender mockup. No wear added to the original photograph.</figcaption>
        </figure>
        <p className="campaign-idea">
          I’d start with a player’s oldest guitar. Which dent would they
          leave alone, and why? Then I’d cut to the Jack, fresh off the bench.
        </p>
        <details>
          <summary>{motionStudy ? "Read the ad, see the full photograph and watch the five-second study" : "Read the ad and see the full photograph"}</summary>
          <div className="campaign-poster">
            <header className="campaign-print-heading">
              <p className="campaign-brand">Wimberly Custom Guitars</p>
              <h3>The first mark<br />is yours.</h3>
            </header>
            <div className="campaign-print-image">
              <ResponsiveImage src="/images/wimberly-jack-antique-bronze-knobs.jpeg" alt="The Jack’s walnut body, leather pickguard with a tooled floral pattern, and two antique bronze knobs." sizes={printSizes} objectFit="contain" />
            </div>
            <div className="campaign-print-copy">
              <p className="campaign-print-premise">We choose the walnut.<br />Work the leather.<br />Shape the instrument.</p>
              <div>
                <p>Meet the Jack: walnut, hand-tooled leather, and antique bronze hardware. The grain and tooling are already there. The marks from the years you play it will be yours.</p>
                <span className="campaign-cta">Explore the Jack’s materials. Join the waitlist.</span>
              </div>
            </div>
          </div>
          {motionStudy ? (
            <section className="campaign-motion" aria-labelledby="campaign-motion-title">
              <header><p className="section-number">Material study · Higgsfield</p><h3 id="campaign-motion-title">The Jack, in motion.</h3></header>
              <figure>
                <video controls muted playsInline preload="none" poster={motionStudy.poster} aria-describedby="motion-study-caption">
                  <source src={motionStudy.src} type="video/mp4" />
                  <a href={motionStudy.src}>Download the motion study</a>
                </video>
                <figcaption id="motion-study-caption">{motionStudy.description}</figcaption>
              </figure>
            </section>
          ) : null}
        </details>
      </div>
      <details className="campaign-treatments">
        <summary>Proposed test, short film, social posts and email</summary>
      <section className="campaign-film" aria-labelledby="campaign-rollout-title">
        <header>
          <p className="section-number">Audience hypothesis · Untested</p>
          <h3 id="campaign-rollout-title">Would a player who loves a worn guitar want a new one?</h3>
          <p>My hunch is that a player who remembers every dent in an old guitar might like the idea of putting the first one in a new Jack.</p>
        </header>
        <ol className="campaign-film-beats">
          <li><span>01</span><div><h4>Start with one player</h4><p>With the musician’s permission, share a short cut of their story on the workshop’s social channels. Hold the print ad until there’s a placement and a budget.</p></div></li>
          <li><span>02</span><div><h4>Show the Jack</h4><p>Cut to the walnut, tooled leather and bronze hardware. Link to the model page and its waitlist. Send the story to readers who’ve signed up for workshop emails.</p></div></li>
          <li><span>03</span><div><h4>Follow the response</h4><p>Track visits to the Jack’s page and completed waitlist signups by link. If people watch but don’t visit, try opening on the guitar. If they visit but don’t sign up, look for unanswered questions in their replies.</p></div></li>
        </ol>
        <p className="campaign-production-note">Proposed test · Not run. I developed the concept and copy for this portfolio. Interviews, filming, permissions, tracking and distribution are still pending.</p>
      </section>
      <section className="campaign-film" aria-labelledby="campaign-film-title">
        <header><p className="section-number">02 / Short film treatment · 30 seconds</p><h3 id="campaign-film-title">Show me the one you’d keep.</h3><p>A player, their own guitar, and one mark with a story. Record the answer in their words, then let them play.</p></header>
        <ol className="campaign-film-beats">
          <li><span>00–05</span><div><h4>The mark</h4><p>Open close on the player’s finger finding a worn spot. Hear the room. Ask “What happened here?”</p></div></li>
          <li><span>05–17</span><div><h4>The person</h4><p>Reveal the player and the instrument. Keep one specific, recorded answer about how the mark got there and why it stays.</p></div></li>
          <li><span>17–26</span><div><h4>The sound</h4><p>Let the player perform a phrase on that guitar. Hold on the hands and keep the sound from the room.</p></div></li>
          <li><span>26–30</span><div><h4>The invitation</h4><p>Cut to the Jack’s walnut, tooled leather, and bronze hardware. Identify it as a new Wimberly instrument. Close with “The first mark is yours.” Explore the Jack. Join the waitlist.</p></div></li>
        </ol>
        <p className="campaign-production-note">Before filming, cast and credit the player, identify their guitar and clear their story and music. No interviews or performances have been recorded for this concept.</p>
      </section>
      <div className="campaign-social" role="group" aria-label="Three-frame social sequence concept">
        <article><span>03 / Player story · Frame 1</span><h3>Which mark<br />would you keep?</h3><p>Open on a detail from the player’s guitar.</p></article>
        <article><span>Frame 2</span><h3>How did<br />it get there?</h3><p>Pair the player’s portrait with a short excerpt from their recorded answer, credited by name.</p></article>
        <article><span>Frame 3</span><h3>The first mark<br />is yours.</h3><p>Show the Jack’s walnut, leather, and hardware, clearly identified as a new Wimberly guitar. Link to its model and materials, then the waitlist.</p></article>
      </div>
      <p className="campaign-production-note">Social sequence treatment. Each edition would pair a different player’s photographs and words with the Jack’s material details.</p>
      <article className="campaign-letter">
        <div><p className="section-number">04 / Launch email concept</p><p className="campaign-subject">Subject: The mark you’d never fix</p></div>
        <div><h3>There’s probably a story there.</h3><p>Look at the guitar you’ve kept the longest. Is there a mark you can place? A room, a person, a night?</p><p>Here at Wimberly, the Jack begins with walnut, hand-tooled leather, and antique bronze hardware. Take a closer look at the materials and join the waitlist to follow the workshop.</p><p>And if there’s a mark you’d never fix, reply and tell us why you’ve kept it.</p><p className="campaign-cta">Explore the Jack’s materials. Join the waitlist.</p></div>
      </article>
      </details>
    </section>
  );
}
