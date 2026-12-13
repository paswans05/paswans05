import { ArrowLeft, ChevronRight, FileCode2, Folder, FolderOpen, HardDrive, Home, Search, LayoutGrid, List, Clock3, Download, Monitor, Star } from "lucide-react";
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
  const [view, setView] = useState<"list" | "grid">("list");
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
        <p className="sidebar-heading">Favorites</p>
        <button className={!folder ? "file-place is-current" : "file-place"} onClick={() => setFolder(null)}><Clock3 size={15} /> Recents</button>
        <button className="file-place" onClick={() => setFolder(null)}><Star size={15} /> Applications</button>
        <button className="file-place" onClick={() => setFolder(null)}><Monitor size={15} /> Desktop</button>
        <button className="file-place" onClick={() => setFolder(null)}><Download size={15} /> Downloads</button>
        <p className="sidebar-heading sidebar-heading--space">Locations</p>
        <div className="file-place file-place--static"><HardDrive size={15} /> Macintosh HD</div>
        <p className="sidebar-heading sidebar-heading--space">Projects</p>
        {folders.map((item) => (
          <button className={folder === item.name ? "file-place is-current" : "file-place"} key={item.name} onClick={() => setFolder(item.name)}>
            <Folder size={15} /> {item.name}
          </button>
        ))}
      </aside>
      <div className="files-main">
        <div className="files-toolbar">
          <button className="toolbar-icon" onClick={() => setFolder(null)} aria-label="Back to Projects"><ArrowLeft size={15} /></button>
          <div className="file-breadcrumb"><HardDrive size={14} /><ChevronRight size={13} /><span>{folder ?? "Projects"}</span></div>
          <label className="files-search"><Search size={14} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" /></label>
          <div className="finder-view-toggle" role="group" aria-label="Project view">
            <button type="button" className={view === "list" ? "is-current" : ""} onClick={() => setView("list")} aria-label="List view" aria-pressed={view === "list"}><List size={15} /></button>
            <button type="button" className={view === "grid" ? "is-current" : ""} onClick={() => setView("grid")} aria-label="Icon view" aria-pressed={view === "grid"}><LayoutGrid size={15} /></button>
          </div>
        </div>
        {folder ? (
          <>
            <p className="files-section-title">{folder} <span>{visibleProjects.length} items</span></p>
            <div className={view === "grid" ? "files-list files-list--grid" : "files-list"}>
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
            <p className="files-section-title">Projects <span>{projects.length} items</span></p>
            <div className={view === "grid" ? "folder-grid" : "folder-grid folder-grid--compact"}>
              {folders.map((item) => (
                <button className="folder-tile" key={item.name} onClick={() => setFolder(item.name)}>
                  <FolderOpen size={29} strokeWidth={1.4} /><strong>{item.name}</strong><small>{item.slugs.length} projects</small>
                </button>
              ))}
            </div>
            <p className="files-section-title files-section-title--recent">All Projects <span>Portfolio</span></p>
            <div className={view === "grid" ? "files-list files-list--grid" : "files-list files-list--compact"}>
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
