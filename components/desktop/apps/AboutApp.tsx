import { ArrowUpRight, CodeXml, BriefcaseBusiness, MapPin, Mail, GraduationCap } from "lucide-react";
import { experience, links } from "@/data/portfolio";

export default function AboutApp() {
  return (
    <div className="about-app app-content">
      <div className="about-cover">
        <div className="avatar-placeholder" aria-label="Profile photo placeholder">
          <span>SP</span>
          <small>INDIA</small>
        </div>
        <div className="about-identity">
          <span className="app-kicker">SOFTWARE ENGINEER · FULL-STACK DEVELOPER</span>
          <h1>Sanjay Paswan</h1>
          <p><MapPin size={14} /> India</p>
        </div>
      </div>
      <div className="about-columns">
        <section>
          <h2>About</h2>
          <p>I build modern web applications, developer tools and AI-powered products. I enjoy turning complex ideas into practical, scalable software experiences.</p>
          <p>My work moves between frontend interfaces, APIs, product integrations, and the details that make a useful tool feel considered.</p>
          <div className="about-socials">
            <a href={links.github} target="_blank" rel="noreferrer"><CodeXml size={15} /> GitHub <ArrowUpRight size={12} /></a>
            <a href={links.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={15} /> LinkedIn <ArrowUpRight size={12} /></a>
            <a href={`mailto:${links.email}`}><Mail size={15} /> Email <ArrowUpRight size={12} /></a>
          </div>
        </section>
        <section>
          <h2>Experience</h2>
          <div className="about-job">
            <span className="timeline-dot" />
            <div><strong>{experience.title}</strong><p>{experience.company}</p><small>{experience.start} — {experience.end}</small></div>
          </div>
          <h2 className="about-education-heading"><GraduationCap size={16} /> Education</h2>
          <div className="about-education">
            <strong>Diploma in Computer Engineering</strong>
            <span>Rajokari Institute of Technology</span>
            <strong>12th · Science (PCM)</strong>
            <span>CBSE</span>
          </div>
        </section>
      </div>
      <p className="not-official-note">A personal portfolio with an Ubuntu-inspired desktop interface. Not an official Ubuntu product.</p>
    </div>
  );
}
