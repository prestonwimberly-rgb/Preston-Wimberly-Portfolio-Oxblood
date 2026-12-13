import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { mailtoHref, siteConfig } from "@/lib/site";
import { essayStructuredData } from "@/lib/structured-data";
import "./essay.css";

const essay = {
  title: "Becoming Sir",
  description: "A Texas State engineering student calls Preston Wimberly “sir” during an airport visit. A personal essay about getting older and seeing your father at your own age.",
  path: "/writing/becoming-sir/",
  image: "/social/becoming-sir.jpg",
};
const socialTitle = `${essay.title} | ${siteConfig.name}`;

export const metadata: Metadata = {
  title: essay.title,
  description: essay.description,
  alternates: { canonical: essay.path },
  openGraph: {
    title: socialTitle,
    description: essay.description,
    type: "article",
    url: essay.path,
    siteName: siteConfig.name,
    images: [{ url: essay.image, width: 1200, height: 630, alt: "Becoming Sir, a personal essay by Preston L. Wimberly" }],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: essay.description,
    images: [essay.image],
  },
};

export default function BecomingSir() {
  const inquiryHref = mailtoHref("Creative direction conversation");
  return (
    <>
      <StructuredData data={essayStructuredData(essay)} />
      <SiteHeader skipHref="#essay-content" contactHref={inquiryHref} />
      <main id="essay-content">
        <article className="essay" aria-labelledby="essay-title">
          <header className="essay-heading">
            <h1 id="essay-title">Becoming Sir</h1>
            <p className="essay-byline">
              Preston L. Wimberly
              <time dateTime="2026-09">September 2026</time>
            </p>
          </header>
          <div className="essay-body">
            <p>
              Yesterday, a group of engineering students from Texas State came out to the
              airport to work on a hangar project I had proposed to their school.
            </p>
            <p>One of them kept calling me sir.</p>
            <p className="essay-inset">“Yes, sir.” “Thank you, sir.” “We appreciate it, sir.”</p>
            <p>
              Every time he said it, I had the same small reaction. I wanted to tell him he
              didn&apos;t have to call me that. Sir sounded old. Sir was the man behind the desk
              when I was the young guy walking through the door. I still have a picture of
              myself that hasn&apos;t kept particularly good track of the years, and in that picture I
              am closer to the students than I am to the men they call sir.
            </p>
            <p>But I turn 42 in a few days.</p>
            <p>
              There is no ceremony for crossing whatever line that is. You simply look up one
              afternoon and find a group of college students standing in your office, asking you
              questions about a project you created. The strange part is that you still feel like
              yourself.
            </p>
            <p>
              At some point during the day, I noticed myself casually dropping a few cuss
              words into conversation. Nothing outrageous. Just enough, apparently, to
              establish that although I might be the 41-year-old airport guy they were calling
              sir, I was still cool.
            </p>
            <p>It embarrasses me a little to admit that.</p>
            <p>
              The students had come because I had given them a real problem to work on.
              They wanted to understand the airport. They asked questions and took notes.
              They listened.
            </p>
            <p>
              Meanwhile, I was standing there sprinkling profanity into conversation like a
              man trying to get invited to the after-party.
            </p>
            <p>
              I was trying to communicate downward, toward their age. He was reaching
              upward, toward mine. And of the two of us, he looked more comfortable with
              where he stood.
            </p>
            <p>
              I started thinking about the men I called sir when I was his age. Some deserved
              it. Some probably didn&apos;t. That wasn&apos;t really the point. I said it because I had been
              taught that respect was something you offered before you knew whether it
              would be returned.
            </p>
            <p>
              You shook a man&apos;s hand. You looked him in the eye. You said please and thank
              you. You didn&apos;t make another person prove his worth before treating him with
              dignity.
            </p>
            <p>Small things. The older I get, the less small they seem.</p>
            <p>
              For years I worried those courtesies were disappearing. Here was a young man
              practicing one, and I was so preoccupied with how old it made me sound that I
              wanted to wave it away. He seemed to give the word very little thought. I was
              the one who had made an afternoon&apos;s worth of trouble out of it.
            </p>
            <p>
              If I believed respect was something you offered, I had an obligation on my side of
              the exchange, too.
            </p>
            <p className="essay-inset">Don&apos;t confuse his manners with your importance.</p>
            <p>
              Twenty years ago, I would have been the kid standing there with a notebook,
              calling somebody sir. Now I was the man being asked the questions. Somewhere
              along the way, I had moved to the other side of the handshake.
            </p>
            <p>
              I thought about my father. When he was my age, he was vice president of
              Southwest Airlines.
            </p>
            <p>
              I had never considered what it felt like for him to be that age. He was my father,
              and he was a vice president. It hadn&apos;t occurred to me that he might still carry a
              picture of himself that didn&apos;t quite match the man everyone else saw.
            </p>
            <p>
              I wondered whether some kid had ever called him sir and caught him off guard.
              Whether he had heard the word and privately wondered when in the hell it had
              come to mean him.
            </p>
            <p>
              We meet our fathers somewhere in the middle of their lives and assume they
              have always been that age. We don&apos;t see the young man still living inside them.
              We don&apos;t know about the parts of themselves they miss, or the things they still
              haven&apos;t figured out.
            </p>
            <p className="essay-inset">Then one day you reach an age you remember your father being.</p>
            <p className="essay-inset">And he doesn&apos;t seem old anymore. He just seems like a man.</p>
            <p>
              The student called me sir again before he left. This time, I didn&apos;t feel the need to
              correct him. I shook his hand and thanked him for coming.
            </p>
          </div>
        </article>
      </main>
      <footer className="site-footer">
        <p>© 2026 Preston Wimberly</p>
        <Link href="/#writing">← All writing</Link>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
