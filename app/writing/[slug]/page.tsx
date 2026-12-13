import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import { articles } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return { title: `${article.title} — Sanjay Paswan`, description: article.description };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <main className="detail-page page-width article-page">
      <Link className="detail-back" href="/writing"><ArrowLeft size={15} /> Back to writing</Link>
      <header className="article-heading">
        <p className="eyebrow">{article.category} <span>·</span> {article.readingTime}</p>
        <h1>{article.title}</h1>
        <time dateTime={article.date}>{new Date(article.date).toLocaleDateString("en", { dateStyle: "long" })}</time>
        <p>{article.description}</p>
      </header>
      <article className="markdown-body"><ReactMarkdown>{article.markdown}</ReactMarkdown></article>
    </main>
  );
}
