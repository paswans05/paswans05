import { ExternalLink, Globe, ShieldCheck } from "lucide-react";
import { links, projects } from "@/data/portfolio";

const linksToShow = [
  { title: "Sanjay Paswan", subtitle: "Personal website", href: links.site, mark: "SP" },
  { title: "GitHub", subtitle: "paswans05", href: links.github, mark: "GH" },
  { title: "LinkedIn", subtitle: "Sanjay Paswan", href: links.linkedin, mark: "in" },
  { title: "CommiX", subtitle: "Published source code", href: projects.find((project) => project.slug === "commix")?.github, mark: "CX" },
];

export default function FirefoxApp() {
  return (
    <div className="firefox-app app-content">
      <div className="firefox-tabs"><span className="firefox-tab"><Globe size={13} /> New tab</span></div>
      <div className="firefox-toolbar">
        <div className="firefox-address"><ShieldCheck size={14} /><span>sanjay-paswan.vercel.app</span></div>
      </div>
      <div className="firefox-start">
        <div className="firefox-logo"><Globe size={31} /></div>
        <p className="app-kicker">BOOKMARKS</p>
        <h2>A few places to start.</h2>
        <p className="firefox-subtitle">Portfolio, code, and professional links.</p>
        <div className="firefox-bookmarks">
          {linksToShow.filter((item) => item.href).map((item) => (
            <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className="firefox-bookmark">
              <span>{item.mark}</span><strong>{item.title}</strong><small>{item.subtitle}</small><ExternalLink size={12} />
            </a>
          ))}
        </div>
        <div className="firefox-note">Links open in a new tab. No unverified project demo links are listed.</div>
      </div>
    </div>
  );
}
