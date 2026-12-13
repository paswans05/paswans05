import { FileCode2, FileJson2, FileText, FolderClosed, Search, Settings2 } from "lucide-react";
import { useState } from "react";
import { skillGroups } from "@/data/portfolio";

const files = [
  { name: "frontend.ts", type: "typescript" },
  { name: "backend.ts", type: "typescript" },
  { name: "ai.config.ts", type: "typescript" },
  { name: "package.json", type: "json" },
];

const snippets: Record<string, string[]> = {
  "frontend.ts": [
    "export const frontend = [",
    ...skillGroups[0].skills.map((item) => `  "${item}",`),
    "] as const;",
    "",
    "// Build clear, accessible interfaces.",
  ],
  "backend.ts": [
    "export const backend = [",
    ...skillGroups[1].skills.map((item) => `  "${item}",`),
    "] as const;",
    "",
    "// Connect reliable APIs and data.",
  ],
  "ai.config.ts": [
    "export const aiDevelopment = [",
    ...skillGroups[3].skills.map((item) => `  "${item}",`),
    "] as const;",
    "",
    "// Apply AI where it makes software more useful.",
  ],
  "package.json": [
    "{",
    '  "name": "sanjay-paswan",',
    '  "role": "Software Engineer",',
    '  "location": "India",',
    '  "building": ["web apps", "developer tools", "AI"],',
    "}",
  ],
};

function SyntaxLine({ line }: { line: string }) {
  const match = line.match(/^(\s*)(\/\/.*|export|import|const|from|as|[\[\]{}(),]|\s*".*")/);
  if (line.trim().startsWith("//")) return <span className="syntax-comment">{line || "\u00a0"}</span>;
  if (line.trim().startsWith('"')) return <span className="syntax-string">{line || "\u00a0"}</span>;
  if (match) {
    const keyword = line.match(/\b(export|const|as)\b/)?.[0];
    if (keyword) {
      const parts = line.split(keyword);
      return <>{parts[0]}<span className="syntax-keyword">{keyword}</span>{parts.slice(1).join(keyword) || "\u00a0"}</>;
    }
  }
  return <>{line || "\u00a0"}</>;
}

export default function CodeApp() {
  const [activeFile, setActiveFile] = useState(files[0].name);
  return (
    <div className="vscode-app app-content">
      <aside className="code-activity-bar">
        <span className="is-current" aria-label="Explorer" title="Explorer"><FolderClosed size={18} /></span>
        <span aria-label="Search" title="Search"><Search size={18} /></span>
        <span aria-label="Extensions" title="Extensions"><FileCode2 size={18} /></span>
        <span className="activity-settings" aria-label="Settings" title="Settings"><Settings2 size={18} /></span>
      </aside>
      <aside className="code-explorer">
        <p>EXPLORER</p>
        <strong><FolderClosed size={13} /> SANJAY-PASWAN</strong>
        {files.map((file) => (
          <button className={activeFile === file.name ? "code-file is-current" : "code-file"} key={file.name} onClick={() => setActiveFile(file.name)}>
            {file.type === "json" ? <FileJson2 size={14} /> : <FileCode2 size={14} />}{file.name}
          </button>
        ))}
        <div className="code-outline"><p>OUTLINE</p><p>TIMELINE</p></div>
      </aside>
      <section className="code-editor">
        <div className="code-tabs">
          <span className="is-active"><FileText size={13} /> {activeFile}<i>×</i></span>
        </div>
        <div className="code-breadcrumb">src <span>›</span> portfolio <span>›</span> {activeFile}</div>
        <div className="code-lines">
          {snippets[activeFile].map((line, index) => (
            <div className="code-line" key={`${activeFile}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><code><SyntaxLine line={line} /></code></div>
          ))}
        </div>
        <footer className="code-status"><span>⎇ main</span><span>TypeScript · UTF-8</span></footer>
      </section>
    </div>
  );
}
