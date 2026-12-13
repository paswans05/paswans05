import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { experience, links, projects, skillGroups } from "@/data/portfolio";

type TerminalEntry = { command: string; output: string };

const commands = ["help", "about", "whoami", "skills", "projects", "experience", "education", "github", "contact", "resume", "clear", "date"];

function commandOutput(command: string): string {
  switch (command) {
    case "help": return `Available commands:\n${commands.join("   ")}\n\nType a command and press Enter.`;
    case "about": return "Sanjay Paswan — Software Engineer & Full-Stack Developer, based in India.\nI build modern web applications, developer tools and AI-powered products.";
    case "whoami": return "sanjay\nSoftware Engineer & Full-Stack Developer";
    case "skills": return skillGroups.map((group) => `${group.name}: ${group.skills.join(", ")}`).join("\n");
    case "projects": return projects.map((project) => `• ${project.name} — ${project.description}`).join("\n");
    case "experience": return `${experience.title} · ${experience.company}\n${experience.start} — ${experience.end}\n\n${experience.description}`;
    case "education": return "Diploma in Computer Engineering — Rajokari Institute of Technology\n12th · Science (PCM) — CBSE";
    case "github": return `GitHub: ${links.github}\nPublic repository information is available from the GitHub app.`;
    case "contact": return `Email: ${links.email}\nLinkedIn: ${links.linkedin}`;
    case "resume": return "Résumé PDF: /assets/resume.pdf";
    case "date": return new Date().toLocaleString("en-IN", { dateStyle: "full", timeStyle: "short" });
    default: return `Command not found: ${command}. Type 'help' to see available commands.`;
  }
}

export default function TerminalApp() {
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight });
  }, [entries]);

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setEntries([]);
    } else {
      setEntries((current) => [...current, { command, output: commandOutput(command) }]);
      setHistory((current) => [...current, command]);
    }
    setInput("");
    setHistoryIndex(-1);
  }

  function navigateHistory(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[history.length - 1 - next] ?? "");
    }
    if (event.key === "ArrowDown" && historyIndex >= 0) {
      event.preventDefault();
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setInput(next < 0 ? "" : history[history.length - 1 - next] ?? "");
    }
  }

  return (
    <div className="terminal-app" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-welcome">
        <p className="terminal-ascii">  _   _ _   _ _   _<br /> | | | | | | | | | |<br /> | |_| | |_| | |_| |<br /> |_____|_____|_____|</p>
        <p>Ubuntu-inspired portfolio terminal <span>·</span> type <b>help</b> to explore</p>
      </div>
      <div className="terminal-output" ref={outputRef} aria-live="polite">
        {entries.map((entry, index) => (
          <div className="terminal-entry" key={`${index}-${entry.command}`}>
            <p className="terminal-command"><span>sanjay@portfolio</span>:<i>~</i>$ {entry.command}</p>
            {entry.command === "resume" ? (
              <p className="terminal-result"><a href="/assets/resume.pdf" target="_blank" rel="noreferrer">Download résumé PDF ↗</a></p>
            ) : (
              <pre className="terminal-result">{entry.output}</pre>
            )}
          </div>
        ))}
      </div>
      <form className="terminal-input-row" onSubmit={runCommand}>
        <label htmlFor="terminal-command"><span>sanjay@portfolio</span>:<i>~</i>$</label>
        <input id="terminal-command" ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={navigateHistory} autoComplete="off" spellCheck={false} aria-label="Enter terminal command" />
        <span className="terminal-cursor" aria-hidden="true" />
      </form>
    </div>
  );
}
