"use client";

import { ArrowUpRight, CodeXml, GitBranch, RefreshCw, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { links } from "@/data/portfolio";

type Repository = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
};

export default function GitHubApp() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github/repositories", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Repository request failed");
        const data = (await response.json()) as Repository[];
        if (!Array.isArray(data)) throw new Error("Unexpected repository response");
        setRepositories(data);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setStatus("error");
      });
    return () => controller.abort();
  }, [attempt]);

  return (
    <div className="github-app app-content">
      <header className="github-profile">
        <div className="github-avatar"><CodeXml size={28} /></div>
        <div><p className="app-kicker">GITHUB PROFILE</p><h2>paswans05</h2><a href={links.github} target="_blank" rel="noreferrer">github.com/paswans05 <ArrowUpRight size={13} /></a></div>
        <a className="github-open button-quiet" href={links.github} target="_blank" rel="noreferrer">Open profile <ArrowUpRight size={14} /></a>
      </header>
      <div className="github-repos-heading"><GitBranch size={16} /><strong>Public repositories</strong><span>Live from GitHub</span></div>
      {status === "loading" && <div className="app-state"><span className="loading-indicator" /> Loading public repositories…</div>}
      {status === "error" && (
        <div className="app-state app-state--error">
          <p>GitHub repository data is temporarily unavailable.</p>
          <button className="button-quiet" onClick={() => { setStatus("loading"); setAttempt((value) => value + 1); }}><RefreshCw size={13} /> Try again</button>
        </div>
      )}
      {status === "ready" && repositories.length === 0 && <div className="app-state">No public repositories were returned by GitHub.</div>}
      {status === "ready" && repositories.length > 0 && (
        <div className="github-repos">
          {repositories.map((repository) => (
            <article className="github-repo" key={repository.name}>
              <div><h3><a href={repository.html_url} target="_blank" rel="noreferrer">{repository.name} <ArrowUpRight size={13} /></a></h3><p>{repository.description || "No description provided."}</p></div>
              <div className="github-repo-meta">
                {repository.language && <span><i className="language-dot" />{repository.language}</span>}
                <span><Star size={12} />{repository.stargazers_count}</span>
                <span>{repository.fork ? "Fork" : "Repository"}</span>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="github-footnote">Repository details come from the public GitHub API. No contribution totals or achievements are estimated.</p>
    </div>
  );
}
