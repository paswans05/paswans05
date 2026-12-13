import { ExternalLink, Compass, LockKeyhole } from "lucide-react";
import { useState, type FormEvent } from "react";
import { links, projects } from "@/data/portfolio";

const linksToShow = [
  { title: "Sanjay Paswan", subtitle: "Personal website", href: links.site, mark: "SP" },
  { title: "GitHub", subtitle: "paswans05", href: links.github, mark: "GH" },
  { title: "LinkedIn", subtitle: "Sanjay Paswan", href: links.linkedin, mark: "in" },
  { title: "CommiX", subtitle: "Published source code", href: projects.find((project) => project.slug === "commix")?.github, mark: "CX" },
];

export default function FirefoxApp() {
  const [address, setAddress] = useState(links.site.replace(/^https?:\/\//, ""));
  const [notice, setNotice] = useState("");

  function navigate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entered = address.trim();
    if (!entered) {
      setNotice("Enter a website address to continue.");
      return;
    }
    try {
      const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(entered) ? entered : `https://${entered}`);
      if (url.protocol !== "https:" && url.protocol !== "http:") {
        setNotice("Only web addresses using HTTP or HTTPS can be opened.");
        return;
      }
      window.open(url.href, "_blank", "noopener,noreferrer");
      setNotice(`${url.hostname} opened in a new tab.`);
    } catch {
      setNotice("That address doesn't look valid. Try a domain such as github.com.");
    }
  }

  return (
    <div className="firefox-app app-content">
      <div className="firefox-tabs"><span className="firefox-tab"><Compass size={13} /> Start Page</span><span className="safari-tab-close">×</span></div>
      <form className="firefox-toolbar safari-toolbar" onSubmit={navigate}>
        <label className="firefox-address"><LockKeyhole size={14} /><input value={address} onChange={(event) => setAddress(event.target.value)} aria-label="Website address" /><button type="submit" aria-label="Open website"><ExternalLink size={13} /></button></label>
      </form>
      <div className="firefox-start">
        <div className="firefox-logo"><Compass size={31} /></div>
        <p className="app-kicker">SAFARI START PAGE</p>
        <h2>Where would you like to go?</h2>
        <p className="firefox-subtitle">Portfolio, code, and professional links.</p>
        <div className="firefox-bookmarks">
          {linksToShow.filter((item) => item.href).map((item) => (
            <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className="firefox-bookmark">
              <span>{item.mark}</span><strong>{item.title}</strong><small>{item.subtitle}</small><ExternalLink size={12} />
            </a>
          ))}
        </div>
        <div className="firefox-note" role="status" aria-live="polite">{notice || "Links open in a new tab. No unverified project demo links are listed."}</div>
      </div>
    </div>
  );
}
