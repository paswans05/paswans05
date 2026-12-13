"use client";

import { useState, type FormEvent } from "react";
import { BriefcaseBusiness, CodeXml, Copy, ExternalLink, Mail, Send } from "lucide-react";
import { links } from "@/data/portfolio";

export default function MailApp() {
  const [name, setName] = useState("");
  const [sender, setSender] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = `From: ${name} (${sender})\n\n${message}`;
    const mailto = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setFeedback("Your email app should open with this message. If it doesn't, contact me directly using the email link.");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setFeedback("Email address copied.");
    } catch (error) {
      console.error("Could not copy the email address.", error);
      setFeedback("Clipboard access is unavailable. Select the email address to copy it.");
    }
  }

  return (
    <div className="mail-app">
      <aside className="mail-sidebar">
        <div className="mail-profile">
          <span className="mail-avatar">SP</span>
          <strong>Sanjay Paswan</strong>
          <span>Software Engineer</span>
          <small>India · Open to opportunities</small>
        </div>
        <div className="mail-socials" aria-label="Social profiles">
          <a href={links.github} target="_blank" rel="noreferrer"><CodeXml size={16} /> GitHub <ExternalLink size={12} /></a>
          <a href={links.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} /> LinkedIn <ExternalLink size={12} /></a>
          <a href={`mailto:${links.email}`}><Mail size={16} /> Email <ExternalLink size={12} /></a>
        </div>
      </aside>
      <section className="mail-compose">
        <div className="mail-heading">
          <div><span className="mail-eyebrow">CONTACT</span><h2>Let&apos;s talk.</h2><p>Have an idea or opportunity? Send a note.</p></div>
          <button type="button" className="mail-copy-button" onClick={copyEmail}><Copy size={14} /> Copy email</button>
        </div>
        <button type="button" className="mail-address" onClick={copyEmail}>{links.email}</button>
        <form onSubmit={submitMessage}>
          <label>Your name<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required maxLength={100} /></label>
          <label>Your email<input type="email" value={sender} onChange={(event) => setSender(event.target.value)} autoComplete="email" required maxLength={254} /></label>
          <label>Subject<input value={subject} onChange={(event) => setSubject(event.target.value)} required maxLength={160} /></label>
          <label>Message<textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={4} required maxLength={5000} /></label>
          <div className="mail-submit-row">
            <button type="submit"><Send size={14} /> Open email app</button>
            <span className="mail-feedback" role="status" aria-live="polite">{feedback}</span>
          </div>
        </form>
      </section>
    </div>
  );
}
