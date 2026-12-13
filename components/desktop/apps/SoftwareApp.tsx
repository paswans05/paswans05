import { ArrowDownToLine, ArrowUpRight, Check, ChevronRight, ExternalLink, Search, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import type { ProjectAppProps } from "@/components/desktop/types";
import ProjectPreview from "@/components/portfolio/ProjectPreview";

const filters = ["All", "Developer tools", "AI", "Web", "Mobile"];

function projectMatches(project: Project, filter: string) {
  if (filter === "All") return true;
  if (filter === "AI") return project.stack.includes("AI");
  if (filter === "Web") return ["Commerce", "Transport"].includes(project.category);
  if (filter === "Mobile") return project.category.includes("Mobile");
  return project.category === filter;
}

export default function SoftwareApp({ projectSlug }: ProjectAppProps) {
  const [filter, setFilter] = useState("All");
  const [selectedSlug, setSelectedSlug] = useState(projectSlug ?? projects[0].slug);
  const selectedProject = projects.find((project) => project.slug === selectedSlug) ?? projects[0];
  const visibleProjects = useMemo(
    () => projects.filter((project) => projectMatches(project, filter)),
    [filter],
  );

  return (
    <div className="software-app app-content">
      <aside className="software-sidebar">
        <div className="software-brand"><ShoppingBag size={18} /><span>Portfolio Store</span></div>
        <span className="sidebar-heading">CATEGORIES</span>
        {filters.map((item) => <button key={item} className={filter === item ? "software-filter is-current" : "software-filter"} onClick={() => setFilter(item)}>{item}</button>)}
        <div className="software-sidebar-note"><span className="yaru-mark">●</span><p>A personal project catalogue.<br />No affiliation with Ubuntu Software.</p></div>
      </aside>
      <div className="software-main">
        <div className="software-toolbar"><span>Explore projects</span><label><Search size={14} /><input placeholder="Search projects" aria-label="Search projects" onChange={(event) => {
          const value = event.target.value.toLowerCase();
          const found = projects.find((project) => project.name.toLowerCase().includes(value));
          if (found) setSelectedSlug(found.slug);
        }} /></label></div>
        <div className="software-project-layout">
          <section className="software-list" aria-label="Project list">
            {visibleProjects.map((project) => (
              <button key={project.slug} className={selectedSlug === project.slug ? "software-project-row is-current" : "software-project-row"} onClick={() => setSelectedSlug(project.slug)}>
                <span className={`store-icon store-icon--${project.preview}`}><ProjectPreview type={project.preview} /></span>
                <span><strong>{project.name}</strong><small>{project.category}</small></span>
                <ChevronRight size={15} />
              </button>
            ))}
            {visibleProjects.length === 0 && <p className="software-empty">No projects in this category.</p>}
          </section>
          <section className="software-detail">
            <div className={`software-art software-art--${selectedProject.preview}`}><ProjectPreview type={selectedProject.preview} large /></div>
            <div className="software-detail-copy">
              <p className="app-kicker">{selectedProject.category}</p>
              <h2>{selectedProject.name}</h2>
              <p>{selectedProject.description}</p>
              <div className="project-tags">{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
              <p className="project-status-label"><span /> {selectedProject.status}</p>
              <div className="software-actions">
                {selectedProject.github ? <a className="button-primary" href={selectedProject.github} target="_blank" rel="noreferrer"><ArrowDownToLine size={14} /> View source</a> : <span className="link-unavailable">Source link not provided</span>}
                <span className="link-unavailable"><ExternalLink size={13} /> Demo not provided</span>
              </div>
              <p className="software-note"><Check size={13} /> Project information is based on published details.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
