import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCase } from "@/components/project-case";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { getProject, projects } from "@/data/projects";
import { getNextProjectLink } from "@/data/project-order.mjs";
import { mailtoHref, siteConfig } from "@/lib/site";
import { projectStructuredData } from "@/lib/structured-data";

type WorkPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const canonicalPath = `/work/${project.slug}/`;
  const socialTitle = `${project.metaTitle} | Preston Wimberly`;
  return {
    title: project.metaTitle,
    description: project.cardSummary,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: socialTitle,
      description: project.cardSummary,
      type: "article",
      url: canonicalPath,
      siteName: siteConfig.name,
      images: [
        {
          url: `/social/${project.slug}.jpg`,
          width: 1200,
          height: 630,
          alt: `${project.title} case study by Preston Wimberly`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: project.cardSummary,
      images: [`/social/${project.slug}.jpg`],
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const nextProjectLink = getNextProjectLink(project.slug);
  const nextProject = getProject(nextProjectLink.slug);
  if (!nextProject) throw new Error(`Missing portfolio project: ${nextProjectLink.slug}`);
  return <>
    <StructuredData data={projectStructuredData(project)} />
    <SiteHeader skipHref="#case-content" />
    <ProjectCase project={project} nextProject={nextProject} />
    <footer className="site-footer case-footer">
      <p>© 2026 Preston Wimberly</p>
      <nav aria-label="Portfolio">
        <Link href="/#work">All selected work</Link>
        <a href="/downloads/preston-wimberly-resume.pdf">Résumé <span aria-hidden="true">↓</span></a>
      </nav>
      <a href={mailtoHref()}>{siteConfig.email}</a>
    </footer>
  </>;
}
