import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";
import ProjectPreview from "@/components/portfolio/ProjectPreview";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Sanjay Paswan`,
    description: project.description,
    openGraph: { title: `${project.name} — Sanjay Paswan`, description: project.description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="detail-page page-width">
      <Link className="detail-back" href="/#work"><ArrowLeft size={15} /> Back to selected work</Link>
      <div className="detail-heading">
        <p className="eyebrow">{project.category} <span>·</span> PROJECT NOTES</p>
        <h1>{project.name}<span>.</span></h1>
        <p>{project.description}</p>
      </div>
      <div className="detail-visual"><ProjectPreview type={project.preview} large /></div>
      <div className="detail-meta">
        <div><p className="eyebrow">STATUS</p><p>{project.status}</p></div>
        <div><p className="eyebrow">TECHNOLOGIES / FOCUS</p><p>{project.stack.join(" · ")}</p></div>
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer" className="detail-source">
            View source code <ArrowUpRight size={15} />
          </a>
        )}
      </div>
      <p className="detail-note">Additional project details and demo links haven&apos;t been published yet.</p>
      <Link href="/#work" className="detail-next">Explore more work <ArrowUpRight size={15} /></Link>
    </main>
  );
}
