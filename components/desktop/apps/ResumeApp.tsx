import { ArrowDownToLine, ExternalLink, FileText } from "lucide-react";

export default function ResumeApp() {
  return (
    <div className="resume-app app-content">
      <header className="resume-toolbar">
        <span><FileText size={16} /> Sanjay-Paswan-Resume.pdf</span>
        <div><a className="button-quiet" href="/assets/resume.pdf" target="_blank" rel="noreferrer"><ExternalLink size={14} /> Open in new tab</a><a className="button-primary" href="/assets/resume.pdf" download="Sanjay-Paswan-Resume.pdf"><ArrowDownToLine size={14} /> Download</a></div>
      </header>
      <div className="resume-viewer">
        <iframe src="/assets/resume.pdf#toolbar=0&navpanes=0" title="Sanjay Paswan résumé PDF">
          <p>Your browser can&apos;t preview this PDF. <a href="/assets/resume.pdf" download>Download the résumé.</a></p>
        </iframe>
      </div>
      <footer className="resume-footnote">PDF preview uses the résumé file in this portfolio.</footer>
    </div>
  );
}
