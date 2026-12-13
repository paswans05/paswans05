import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import { experience, links, projects, skillGroups } from "@/data/portfolio";
import type { DesktopAppProps } from "@/components/desktop/types";

const featuredProject = projects.find((project) => project.featured) ?? projects[0];
const highlightSkills = skillGroups[0].skills.slice(0, 5);

export default function AboutApp({ onLaunch }: DesktopAppProps) {
  return (
    <div className="home-app app-content">
      <section className="home-hero">
        <div className="home-intro">
          <p className="home-eyebrow"><span>PERSONAL PORTFOLIO</span><span><MapPin size={12} /> INDIA</span></p>
          <div className="home-identity">
            <div className="avatar-placeholder" role="img" aria-label="Profile photo placeholder">
              <span>SP</span>
              <small>INDIA</small>
            </div>
            <div>
              <h1>Sanjay Paswan</h1>
              <p>Software Engineer &amp; Full-Stack Developer</p>
            </div>
          </div>
          <p className="home-headline">Building useful software, developer tools, and AI-powered experiences.</p>
          <p className="home-description">
            I build modern web applications, developer tools, and AI-powered products. I enjoy turning complex ideas into practical, scalable software experiences.
          </p>
          <div className="home-actions">
            <button type="button" className="button-primary" onClick={() => onLaunch("software", featuredProject.slug)}>
              Explore my work <ArrowRight size={14} />
            </button>
            <a className="button-quiet" href={`mailto:${links.email}`}>
              Get in touch <ArrowUpRight size={13} />
            </a>
          </div>
          <nav className="home-socials" aria-label="Profile links">
            <a href={links.github} target="_blank" rel="noreferrer"><CodeXml size={14} /> GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={14} /> LinkedIn</a>
            <a href={`mailto:${links.email}`}><Mail size={14} /> Email</a>
          </nav>
        </div>

        <section className="home-featured" aria-label="Featured project">
          <div className="home-featured-art" aria-hidden="true">
            <div className="home-editor">
              <div className="home-editor-bar"><span /><span /><span /><small>COMMIX · AI COMMIT TOOL</small></div>
              <div className="home-editor-code"><i>01</i><span><b>Generate</b> clear commit messages</span></div>
              <div className="home-editor-code"><i>02</i><span><em>Edit</em> and refine with AI</span></div>
              <div className="home-editor-code"><i>03</i><span className="home-code-muted">✓ Review before committing</span></div>
            </div>
            <span className="home-art-caption">AI · DEVELOPER TOOLS</span>
          </div>
          <div className="home-featured-copy">
            <p className="app-kicker">FEATURED PROJECT</p>
            <h2>{featuredProject.name}</h2>
            <p>{featuredProject.description}</p>
            <div className="home-project-tags">
              {featuredProject.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
            <button type="button" className="home-project-link" onClick={() => onLaunch("software", featuredProject.slug)}>
              View project details <ArrowUpRight size={13} />
            </button>
          </div>
        </section>
      </section>

      <section className="home-details" aria-label="Experience and education">
        <div className="home-detail">
          <p className="home-detail-label"><BriefcaseBusiness size={13} /> EXPERIENCE</p>
          <strong>{experience.title} <span>· {experience.company}</span></strong>
          <small>{experience.start} — {experience.end}</small>
        </div>
        <div className="home-detail">
          <p className="home-detail-label"><GraduationCap size={14} /> EDUCATION</p>
          <strong>Diploma in Computer Engineering</strong>
          <small>Rajokari Institute of Technology</small>
          <small>12th · Science (PCM), CBSE</small>
        </div>
      </section>

      <div className="home-toolkit">
        <span>TOOLKIT</span>
        {highlightSkills.map((skill) => <span className="home-skill" key={skill}>{skill}</span>)}
      </div>
      <p className="not-official-note">A personal portfolio with an Ubuntu-inspired desktop interface. Not an official Ubuntu product.</p>
    </div>
  );
}
