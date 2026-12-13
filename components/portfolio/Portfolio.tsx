"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  AtSign,
  BriefcaseBusiness,
  Check,
  Command,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import Link from "next/link";
import type { FormEvent, KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  experience,
  links,
  projects,
  skillGroups,
} from "@/data/portfolio";
import ProjectPreview from "@/components/portfolio/ProjectPreview";

const navigation = [
  { label: "Work", id: "work" },
  { label: "Writing", id: "writing" },
  { label: "Lab", id: "lab" },
  { label: "About", id: "about" },
  { label: "Résumé", id: "resume" },
  { label: "Contact", id: "contact" },
];

const commandItems = [
  ...navigation.map((item) => ({
    label: item.label,
    detail: `Go to ${item.label.toLowerCase()}`,
    href: `#${item.id}`,
  })),
  ...projects.map((project) => ({
    label: project.name,
    detail: project.category,
    href: `/projects/${project.slug}`,
  })),
  {
    label: "GitHub",
    detail: "Open GitHub profile",
    href: links.github,
  },
  {
    label: "LinkedIn",
    detail: "Open LinkedIn profile",
    href: links.linkedin,
  },
];


function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="project-card">
      <Link
        className="project-card__preview-link"
        href={`/projects/${project.slug}`}
        aria-label={`View details for ${project.name}`}
      >
        <ProjectPreview type={project.preview} />
      </Link>
      <div className="project-card__body">
        <div className="project-card__heading">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
          </div>
          <Link
            className="icon-link"
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.name} details`}
          >
            <ArrowUpRight size={17} strokeWidth={1.6} />
          </Link>
        </div>
        <p className="project-card__description">{project.description}</p>
        <div className="tag-row">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        <div className="project-card__footer">
          <span>{project.status}</span>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return normalized
      ? commandItems.filter((item) =>
          `${item.label} ${item.detail}`.toLowerCase().includes(normalized),
        )
      : commandItems.slice(0, 7);
  }, [query]);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((current) => (current + 1) % Math.max(results.length, 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((current) => (current - 1 + results.length) % Math.max(results.length, 1));
    }
    if (event.key === "Enter" && results[selected]) {
      window.location.href = results[selected].href;
      onClose();
    }
  }

  if (!open) return null;

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <section
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search this portfolio"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="palette-search">
          <Search size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
            onKeyDown={handleKeyDown}
            placeholder="Search projects and pages..."
            aria-label="Search projects and pages"
          />
          <button type="button" className="keycap" onClick={onClose} aria-label="Close search">
            esc
          </button>
        </div>
        <p className="palette-label">QUICK LINKS</p>
        <div className="palette-results">
          {results.length ? results.map((item, index) => (
            <a
              href={item.href}
              key={item.href}
              className={index === selected ? "palette-result is-selected" : "palette-result"}
              onMouseEnter={() => setSelected(index)}
              onClick={onClose}
            >
              <span>{item.label}</span>
              <small>{item.detail}</small>
              <ArrowUpRight size={15} />
            </a>
          )) : (
            <p className="palette-empty">No matches. Try a project or section name.</p>
          )}
        </div>
        <div className="palette-hint"><span><ArrowUp size={12} /><ArrowDown size={12} /> to navigate</span><span>↵ to select</span></div>
      </section>
    </div>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Portfolio enquiry — ${String(data.get("name"))}`);
    const body = encodeURIComponent(
      `From: ${String(data.get("name"))} (${String(data.get("email"))})\n\n${String(data.get("message"))}`,
    );
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-pair">
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={100} placeholder="Name" />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
        </label>
      </div>
      <label>
        A little about it
        <textarea name="message" required minLength={10} maxLength={5000} rows={4} placeholder="What are you working on?" />
      </label>
      <div className="form-footer">
        <button className="button button--primary" type="submit">Open email <ArrowUpRight size={16} /></button>
        {sent && <p role="status">Your email app should open with the message ready to send.</p>}
      </div>
      <p className="form-note">The form opens your email app; your message is never sent to or stored by this site.</p>
    </form>
  );
}

export default function Portfolio() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [progress, setProgress] = useState(0);
  const [copyStatus, setCopyStatus] = useState<"copied" | "failed" | null>(null);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      window.localStorage.setItem("portfolio-theme", next);
      return next;
    });
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const stored = window.localStorage.getItem("portfolio-theme");
      const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      const initial = stored === "light" || stored === "dark" ? stored : preferred;
      setTheme(initial);
      document.documentElement.dataset.theme = initial;
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === "Escape") {
        setPaletteOpen(false);
        setMobileOpen(false);
      } else if (event.key === "t" && !event.metaKey && !event.ctrlKey && !(event.target instanceof HTMLInputElement) && !(event.target instanceof HTMLTextAreaElement)) {
        toggleTheme();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleTheme]);

  useEffect(() => {
    const sectionIds = ["top", ...navigation.map((item) => item.id)];
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setActiveSection(id);
      }, { rootMargin: "-25% 0px -65% 0px" });
      observer.observe(element);
      observers.push(observer);
    });
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    window.setTimeout(() => setCopyStatus(null), 3000);
  }

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} />
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Sanjay Paswan, home">SP<span>.</span></a>
          <nav className={mobileOpen ? "primary-nav is-open" : "primary-nav"} aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                href={`#${item.id}`}
                key={item.id}
                className={activeSection === item.id ? "nav-link is-active" : "nav-link"}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <button type="button" className="header-icon search-trigger" onClick={() => setPaletteOpen(true)} aria-label="Search (Control K)">
              <Search size={17} />
              <span className="search-label">Search</span>
              <kbd><Command size={10} /> K</kbd>
            </button>
            <button type="button" className="header-icon theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`} title="Toggle theme (T)">
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <button type="button" className="header-icon mobile-toggle" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="availability-dot" /> Software engineer <span className="kicker-divider">/</span> India</p>
            <h1 id="hero-title">Sanjay<br /><span>Paswan.</span></h1>
            <p className="hero-role">Software Engineer &amp; Full-Stack Developer</p>
            <p className="hero-intro">I build modern web applications, developer tools, and AI-powered products. I enjoy turning complex ideas into practical, scalable software experiences.</p>
            <div className="hero-actions">
              <a className="button button--primary" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
              <a className="button button--quiet" href="#resume">View résumé <ArrowRight size={15} /></a>
            </div>
            <div className="hero-socials">
                  <a href={links.github} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} /> GitHub <ArrowUpRight size={12} /></a>
                  <a href={links.linkedin} target="_blank" rel="noreferrer"><AtSign size={16} /> LinkedIn <ArrowUpRight size={12} /></a>
            </div>
          </div>
          <div className="hero-aside">
            <div className="portrait-placeholder" aria-label="Profile image placeholder for Sanjay Paswan">
              <span>SP</span>
              <i>INDIA · IN</i>
            </div>
            <p className="aside-note">Thoughtful software,<br />built for the real world.</p>
            <span className="aside-index">01 — 07</span>
          </div>
          <a className="hero-scroll" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="stats-band page-width" aria-label="Portfolio at a glance">
          <div><strong>{String(projects.length).padStart(2, "0")}</strong><span>Selected projects</span></div>
          <div><strong>{experience.duration}</strong><span>At MiClient</span></div>
          <div><strong>{String(projects.filter((project) => project.category === "Developer tools").length).padStart(2, "0")}</strong><span>Developer tools</span></div>
        </section>

        <section id="work" className="section page-width">
          <div className="section-heading">
            <div><p className="eyebrow">01 / SELECTED WORK</p><h2>Things I&apos;ve been<br /><span>building.</span></h2></div>
            <p className="section-intro">A selection of products, experiments, and tools—each made to solve a problem or explore an idea.</p>
          </div>
          {projects[0] && (
            <article className="featured-project">
              <Link className="featured-visual" href={`/projects/${projects[0].slug}`} aria-label="View CommiX project details">
                <ProjectPreview type="commit" large />
                <span className="featured-corner"><ArrowUpRight size={20} /></span>
              </Link>
              <div className="featured-copy">
                <p className="eyebrow">FEATURED PROJECT · DEVELOPER TOOLS</p>
                <h3><Link href={`/projects/${projects[0].slug}`}>CommiX</Link></h3>
                <p>{projects[0].description}</p>
                <div className="tag-row">{projects[0].stack.map((item) => <span key={item}>{item}</span>)}</div>
                <div className="featured-links">
                  <Link href={`/projects/${projects[0].slug}`}>Explore project <ArrowRight size={15} /></Link>
                  {projects[0].github && <a href={projects[0].github} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={14} /></a>}
                </div>
                <span className="project-status"><i /> {projects[0].status}</span>
              </div>
            </article>
          )}
          <div className="project-grid">
            {projects.slice(1).map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
          <p className="project-note">Project statuses and links are shown only when confirmed. More details are available on each project page.</p>
        </section>

        <section id="writing" className="section section--bordered page-width">
          <div className="section-heading section-heading--compact">
            <div><p className="eyebrow">02 / WRITING</p><h2>Notes from<br /><span>the process.</span></h2></div>
            <div className="archive-note"><span className="archive-line" /><p>A small archive of ideas, lessons, and things worth remembering.</p></div>
          </div>
          <div className="empty-archive">
            <span className="empty-archive__icon">¶</span>
            <div><h3>No published articles yet.</h3><p>When there&apos;s something worth sharing, you&apos;ll find it here.</p></div>
            <span className="eyebrow">IN THE MEANTIME · BACK TO BUILDING</span>
          </div>
        </section>

        <section id="lab" className="section section--bordered page-width">
          <div className="section-heading section-heading--compact">
            <div><p className="eyebrow">03 / THE LAB</p><h2>Curiosity,<br /><span>in progress.</span></h2></div>
            <p className="section-intro">A home for prototypes, open-source experiments, and ideas still finding their shape.</p>
          </div>
          <div className="lab-panel">
            <div className="lab-orbit" aria-hidden="true"><span>SP</span><i /><i /><i /></div>
            <div className="lab-copy"><span className="status-label"><i /> IN THE WORKS</span><h3>Room for the next idea.</h3><p>The lab is still taking shape. I&apos;ll share experiments here when they&apos;re ready to be useful—or at least interesting.</p></div>
            <span className="lab-serial">LAB / 001</span>
          </div>
        </section>

        <section id="about" className="section section--bordered page-width">
          <div className="section-heading">
            <div><p className="eyebrow">04 / A LITTLE ABOUT ME</p><h2>Good software<br /><span>feels simple.</span></h2></div>
            <p className="section-intro">I&apos;m Sanjay, a software engineer in India who likes making complex things feel clear, useful, and human.</p>
          </div>
          <div className="about-grid">
            <div className="about-story">
              <p>I build across the stack—from thoughtful interfaces to the APIs and integrations behind them. My work spans web applications, developer tools, and AI-powered products.</p>
              <p>I care about the details that make software dependable: clear interactions, maintainable code, and features that solve a real problem. I enjoy moving from a rough idea to a product people can use.</p>
              <p>Outside the implementation, I stay curious about developer experience, practical AI, and the small decisions that make digital products feel considered.</p>
              <div className="education-list">
                <p className="eyebrow">EDUCATION</p>
                <div><span>Diploma in Computer Engineering</span><span>Rajokari Institute of Technology</span></div>
                <div><span>12th · Science (PCM)</span><span>CBSE</span></div>
              </div>
            </div>
            <div className="skills-list">
              <p className="eyebrow">TOOLS OF THE TRADE</p>
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <p>{group.skills.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="resume" className="section section--bordered page-width">
          <div className="section-heading section-heading--compact">
            <div><p className="eyebrow">05 / EXPERIENCE &amp; RÉSUMÉ</p><h2>A few years<br /><span>of figuring it out.</span></h2></div>
            <a className="button button--outline" href="/assets/resume.pdf" download="Sanjay-Paswan-Resume.pdf">Download résumé <ArrowDown size={15} /></a>
          </div>
          <div className="experience-row">
            <div className="experience-date">{experience.start}<br />— {experience.end}</div>
            <div className="experience-role"><h3>{experience.title}</h3><p>{experience.company}</p></div>
            <p className="experience-description">{experience.description}</p>
            <ArrowUpRight className="experience-arrow" size={18} />
          </div>
        </section>

        <section id="contact" className="section section--bordered contact-section page-width">
          <div className="contact-intro">
            <p className="eyebrow">06 / CONTACT</p>
            <h2>Have a good<br /><span>one in mind?</span></h2>
            <p>I&apos;m open to thoughtful conversations and professional opportunities. Tell me a little about what you&apos;re building.</p>
            <button className="copy-email" type="button" onClick={copyEmail}>
              {copyStatus === "copied" ? <Check size={15} /> : <Mail size={15} />}
              {copyStatus === "copied" ? "Copied to clipboard" : copyStatus === "failed" ? "Copy failed — paswans05@gmail.com" : links.email}
              {!copyStatus && <span>↗</span>}
            </button>
            <div className="contact-socials">
              <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
              <a href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="wordmark" href="#top">SP<span>.</span></a>
        <p>Designed and built with care by Sanjay Paswan.</p>
        <a href="#top" className="back-top">Back to top <ArrowUp size={14} /></a>
        <span className="footer-year">© {new Date().getFullYear()}</span>
      </footer>

      <CommandPalette key={paletteOpen ? "open" : "closed"} open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
