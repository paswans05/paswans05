import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Writing — Sanjay Paswan",
  description: "Notes and articles by Sanjay Paswan.",
};

export default function WritingPage() {
  return (
    <main className="detail-page page-width writing-page">
      <Link className="detail-back" href="/#writing"><ArrowLeft size={15} /> Back to home</Link>
      <div className="detail-heading">
        <p className="eyebrow">WRITING / ARCHIVE</p>
        <h1>Notes from<br /><span>the process.</span></h1>
        <p>A small archive of ideas, lessons, and things worth remembering.</p>
      </div>
      <div className="writing-empty">
        <span className="empty-archive__icon">¶</span>
        <h2>No published articles yet.</h2>
        <p>There are no articles in the archive right now. Check back later.</p>
      </div>
    </main>
  );
}
