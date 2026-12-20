import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findArticle, publishedArticles } from "@/content/news";
import { Nav } from "@/components/Nav";
import { ArticleHeader, ArticleHero, ArticleBody, ArticleBack } from "@/components/Article";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return publishedArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  return article ? { title: `${article.title} — CGE Solar`, description: article.summary } : {};
}

/** All five sections of a reference article page, in the same order. */
export default async function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();

  return (
    <>
      <Nav />
      <main>
        <ArticleHeader article={article} /> {/* 00 Article header */}
        <ArticleHero article={article} />   {/* 01 Hero */}
        <ArticleBody article={article} />   {/* 02 Body */}
        <ArticleBack />                     {/* 03 Back */}
      </main>
      <Footer />                            {/* 04 Footer */}
    </>
  );
}
