import { ArrowLeft, ChevronRight, FileCode2, Folder, FolderOpen, HardDrive, Home, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { projects } from "@/data/portfolio";
import type { DesktopAppProps } from "@/components/desktop/types";

const folders: { name: string; slugs: string[] }[] = [
  { name: "AI Projects", slugs: ["commix", "askbharatai"] },
  { name: "Web Applications", slugs: ["dropdrinx", "cabwala"] },
  { name: "Developer Tools", slugs: ["commix", "currency-in-word"] },
  { name: "Open Source", slugs: ["agentpulse"] },
  { name: "Mobile Applications", slugs: ["askbharatai"] },
  { name: "Experiments", slugs: ["kingsfall"] },
];

export default function FilesApp({ onLaunch }: DesktopAppProps) {
  const [folder, setFolder] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const currentFolder = folders.find((item) => item.name === folder);
  const visibleProjects = useMemo(() => {
    const list = currentFolder
      ? projects.filter((project) => currentFolder.slugs.includes(project.slug))
      : projects;
    return list.filter((project) =>
      `${project.name} ${project.description}`.toLowerCase().includes(query.toLowerCase()),
    );
  }, [currentFolder, query]);

  return (
    <div className="files-app app-content">
      <aside className="files-sidebar">
        <p className="sidebar-heading">PLACES</p>
        <button className={!folder ? "file-place is-current" : "file-place"} onClick={() => setFolder(null)}><Home size={15} /> Home</button>
        <div className="file-place file-place--static"><HardDrive size={15} /> Portfolio</div>
        <p className="sidebar-heading sidebar-heading--space">PROJECT FOLDERS</p>
        {folders.map((item) => (
          <button className={folder === item.name ? "file-place is-current" : "file-place"} key={item.name} onClick={() => setFolder(item.name)}>
            <Folder size={15} /> {item.name}
          </button>
        ))}
      </aside>
      <div className="files-main">
        <div className="files-toolbar">
          <button className="toolbar-icon" onClick={() => setFolder(null)} aria-label="Back to home"><ArrowLeft size={15} /></button>
          <div className="file-breadcrumb"><Home size={14} /><ChevronRight size={13} /><span>{folder ?? "Home"}</span></div>
          <label className="files-search"><Search size={14} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" /></label>
        </div>
        {folder ? (
          <>
            <p className="files-section-title">{folder} <span>{visibleProjects.length} items</span></p>
            <div className="files-list">
              {visibleProjects.map((project) => (
                <button className="file-row" key={project.slug} onClick={() => onLaunch("software", project.slug)}>
                  <span className="file-type-icon"><FileCode2 size={20} /></span>
                  <span className="file-row-name"><strong>{project.name}</strong><small>{project.category} · {project.status}</small></span>
                  <span className="file-row-detail">Project details</span>
                  <ChevronRight size={15} />
                </button>
              ))}
              {visibleProjects.length === 0 && <p className="files-empty">No projects match that search.</p>}
            </div>
          </>
        ) : (
          <>
            <p className="files-section-title">Your projects <span>{projects.length} items</span></p>
            <div className="folder-grid">
              {folders.map((item) => (
                <button className="folder-tile" key={item.name} onClick={() => setFolder(item.name)}>
                  <FolderOpen size={29} strokeWidth={1.4} /><strong>{item.name}</strong><small>{item.slugs.length} projects</small>
                </button>
              ))}
            </div>
            <p className="files-section-title files-section-title--recent">All projects <span>Portfolio</span></p>
            <div className="files-list files-list--compact">
              {projects.map((project) => (
                <button className="file-row" key={project.slug} onClick={() => onLaunch("software", project.slug)}>
                  <span className="file-type-icon"><FileCode2 size={20} /></span>
                  <span className="file-row-name"><strong>{project.name}</strong><small>{project.description}</small></span>
                  <span className="file-row-detail">{project.status}</span>
                  <ChevronRight size={15} />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
