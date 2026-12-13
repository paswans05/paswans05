import { projects } from "@/data/portfolio";

function ProjectMark({ type }: { type: string }) {
  const marks: Record<string, string> = {
    commit: "commit",
    bharat: "भारत",
    kingsfall: "♞",
    currency: "₹",
    dropdrinx: "D.",
    cabwala: "C",
    agentpulse: "A/",
  };
  return <span aria-hidden="true">{marks[type] ?? "SP"}</span>;
}

export default function ProjectPreview({
  type,
  large = false,
}: {
  type: string;
  large?: boolean;
}) {
  return (
    <div
      className={`project-preview project-preview--${type}${large ? " project-preview--large" : ""}`}
      aria-hidden="true"
    >
      {type === "commit" ? (
        <div className="editor-window">
          <div className="editor-top"><span /><span /><span /><i>COMMIT MESSAGE</i></div>
          <div className="editor-body">
            <span className="editor-gutter">01<br />02<br />03</span>
            <div>
              <span className="code-muted">feat:</span> <span>make the small things</span><br />
              <span className="code-muted">     </span> <span>feel effortless</span><br />
              <span className="code-green">+ reviewed with AI</span>
            </div>
          </div>
          <div className="editor-status"><span>commix</span><span>ready to commit ↗</span></div>
        </div>
      ) : (
        <div className="project-mark"><ProjectMark type={type} /></div>
      )}
      {!large && <span className="preview-index">S / {projects.findIndex((project) => project.preview === type) + 1}</span>}
    </div>
  );
}
