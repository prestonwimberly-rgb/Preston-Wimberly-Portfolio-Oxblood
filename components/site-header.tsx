import Link from "next/link";

type SiteHeaderProps = {
  skipHref: string;
  home?: boolean;
};

export function SiteHeader({ skipHref, home = false }: SiteHeaderProps) {
  const root = home ? "" : "/";
  return (
    <>
      <a className="skip-link" href={skipHref}>Skip to content</a>
      <header className={home ? "site-header home-header" : "site-header"} id="top">
        {home ? (
          <p className="occupation">Creative Director &amp; Producer</p>
        ) : (
          <Link className="wordmark" href="/" aria-label="Preston Wimberly, home">
            Preston <span>Wimberly</span>
          </Link>
        )}
        <nav className="site-nav" aria-label="Primary navigation">
          <a href={`${root}#work`}>Work</a>
          <a href={`${root}#writing`}>Writing</a>
          <a href={`${root}#independent`}>Films</a>
          <a href={`${root}#about`}>About</a>
          <a href="/downloads/preston-wimberly-resume.pdf">Résumé</a>
          <a href={`${root}#contact`}>Contact</a>
        </nav>
      </header>
    </>
  );
}
